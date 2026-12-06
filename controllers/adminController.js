// CONTROLADOR del administrador: resumen, pedidos, productos, envíos, metales y diseño del sitio
const Pedido = require('../models/pedido');
const Producto = require('../models/producto');
const Metal = require('../models/metal');
const Config = require('../models/config');
const volver = (res, sec, m) => res.redirect('/admin/' + sec + '?m=' + encodeURIComponent(m));
const Fin = require('../models/finanzas');
const db = require('../config/db');
const PDFDocument = require('pdfkit');
const SECCIONES = ['resumen', 'finanzas', 'pedidos', 'productos', 'proveedores', 'compras', 'produccion', 'cuentas', 'gastos', 'envios', 'metales', 'reportes', 'diseno'];

exports.panel = async (req, res) => {
  const sec = SECCIONES.includes(req.params.sec) ? req.params.sec : 'resumen';
  const d = { sec, estados: Pedido.ESTADOS, estadosEnvio: Pedido.ESTADOS_ENVIO };
  if (sec === 'resumen') d.r = await Pedido.resumen();
  if (sec === 'pedidos') d.pedidos = await Pedido.listarTodos();
  if (sec === 'productos') { d.productos = await Producto.listar({ todos: true }); d.edit = req.query.editar ? await Producto.buscar(req.query.editar) : null; }
  if (sec === 'envios') d.envios = await Pedido.listarEnvios();
  if (sec === 'metales') d.metales = await Metal.listar();
  if (sec === 'finanzas') { d.f = await Fin.resumen(); d.margenes = await Fin.margenes(); }
  if (sec === 'proveedores') d.proveedores = await Fin.proveedores();
  if (sec === 'compras') { d.compras = await Fin.compras(); d.proveedores = await Fin.proveedores(); d.metales = await Metal.listar(); }
  if (sec === 'produccion') { d.lotes = await Fin.lotes(); d.productos = await Producto.listar({ todos: true }); d.metales = await Metal.listar(); }
  if (sec === 'cuentas') { d.cobrar = await Fin.cobrar(); d.pagar = await Fin.pagar(); }
  if (sec === 'gastos') d.gastos = await Fin.gastos();
  res.render('admin', d);
};
exports.estado = async (req, res) => { await Pedido.cambiarEstado(req.body.id_pedido, req.body.estado, req.body.transportista); volver(res, 'pedidos', 'Estado actualizado'); };
exports.guardarProducto = async (req, res) => {
  if (req.body.id_producto) await Producto.actualizar(req.body.id_producto, req.body); else await Producto.crear(req.body);
  volver(res, 'productos', 'Producto guardado');
};
exports.alternarProducto = async (req, res) => { await Producto.cambiarActivo(req.body.id_producto); volver(res, 'productos', 'Visibilidad actualizada'); };
exports.envio = async (req, res) => { await Pedido.actualizarEnvio(req.body.id_envio, req.body.transportista, req.body.cod_seguimiento, req.body.estado); volver(res, 'envios', 'Envío actualizado'); };
exports.metal = async (req, res) => { await Metal.actualizar(req.body.id_metal, req.body.stock_kg, req.body.costo_kg); volver(res, 'metales', 'Inventario actualizado'); };
exports.diseno = async (req, res) => {
  const b = req.body, d = {};
  ['nombre_tienda', 'eslogan', 'banner_titulo', 'banner_texto', 'direccion', 'facebook', 'minimo_mayor', 'horario', 'entregas', 'paises_envio', 'materia_prima'].forEach((k) => { if (b[k] !== undefined) d[k] = String(b[k]).slice(0, 300); });
  if (/^#[0-9a-fA-F]{6}$/.test(b.color_principal || '')) d.color_principal = b.color_principal;
  await Config.guardar(d);
  volver(res, 'diseno', 'Diseño guardado');
};

exports.proveedor = async (req, res) => { await Fin.addProveedor(req.body); volver(res, 'proveedores', 'Proveedor agregado'); };
exports.compra = async (req, res) => { await Fin.addCompra(req.body); volver(res, 'compras', 'Compra registrada y metal sumado al inventario'); };
exports.pagarCompra = async (req, res) => { await Fin.pagarCompra(req.body.id_compra); volver(res, 'cuentas', 'Compra marcada como pagada'); };
exports.gasto = async (req, res) => { await Fin.addGasto(req.body); volver(res, 'gastos', 'Gasto registrado'); };
exports.lote = async (req, res) => {
  try { await Fin.addLote(req.body); volver(res, 'produccion', 'Lote creado y metal descontado'); } catch (e) { volver(res, 'produccion', e.message); }
};
exports.finalizarLote = async (req, res) => { await Fin.finalizarLote(req.body.id_lote); volver(res, 'produccion', 'Lote terminado: el stock del producto aumentó'); };
exports.cobrar = async (req, res) => { await Fin.cobrarPedido(req.body.id_pedido); volver(res, 'cuentas', 'Pedido marcado como cobrado'); };

// Reportes en PDF: /admin/reporte/ventas | inventario | finanzas
exports.reporte = async (req, res) => {
  const tipo = ['ventas', 'inventario', 'finanzas'].includes(req.params.tipo) ? req.params.tipo : 'ventas';
  const doc = new PDFDocument({ margin: 40 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=reporte-' + tipo + '.pdf');
  doc.pipe(res);
  doc.fontSize(18).text('La Cumbre - Genuine Pewter'); doc.fontSize(12).text('Reporte de ' + tipo + ' · ' + new Date().toLocaleString('es-BO')); doc.moveDown();
  if (tipo === 'ventas') (await Pedido.listarTodos()).forEach((p) => doc.fontSize(10).text('Pedido ' + p.id_pedido + ' · ' + p.cliente + ' · ' + p.estado + ' · Bs ' + p.total + (p.pagado ? ' · cobrado' : ' · por cobrar')));
  if (tipo === 'inventario') { doc.fontSize(12).text('Productos'); (await Producto.listar({ todos: true })).forEach((p) => doc.fontSize(10).text(p.nombre + ' · stock ' + p.stock + ' · Bs ' + p.precio)); doc.moveDown().fontSize(12).text('Metales'); (await Metal.listar()).forEach((m) => doc.fontSize(10).text(m.nombre + ' · ' + m.stock_kg + ' kg · Bs ' + m.costo_kg + ' por kg')); }
  if (tipo === 'finanzas') { const f = await Fin.resumen(); [['Ingresos por ventas', f.ingresos], ['Compras de materia prima', f.compras], ['Gastos operativos', f.gastos], ['Inversiones', f.inversiones], ['Ganancia', f.ganancia]].forEach((x) => doc.fontSize(12).text(x[0] + ': Bs ' + Number(x[1]).toFixed(2))); doc.text('Margen: ' + Number(f.margen).toFixed(1) + ' %'); }
  doc.end();
};
// Respaldo: descarga todas las tablas en un archivo JSON (sin contraseñas)
exports.respaldo = async (req, res) => {
  const out = {};
  for (const t of ['roles', 'usuarios', 'productos', 'pedidos', 'detalle_pedido', 'envios', 'carrito', 'metales', 'lotes_produccion', 'consumo_metal', 'configuracion', 'proveedores', 'compras', 'gastos']) {
    out[t] = (await db.query('SELECT * FROM ' + t)).rows;
    if (t === 'usuarios') out[t].forEach((u) => delete u.password_hash);
  }
  res.setHeader('Content-Disposition', 'attachment; filename=respaldo-lacumbre-' + new Date().toISOString().slice(0, 10) + '.json');
  res.json(out);
};
