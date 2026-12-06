// MODELO Finanzas: proveedores, compras de metal, gastos, producción por lote y cuentas por cobrar/pagar
const db = require('../config/db');
const q = async (s, p) => (await db.query(s, p)).rows;
exports.resumen = async () => {
  const r = (await q(`SELECT (SELECT COALESCE(SUM(total),0) FROM pedidos WHERE estado <> 'Cancelado') AS ingresos,
    (SELECT COALESCE(SUM(costo_total),0) FROM compras) AS compras,
    (SELECT COALESCE(SUM(monto),0) FROM gastos WHERE categoria <> 'Inversión') AS gastos,
    (SELECT COALESCE(SUM(monto),0) FROM gastos WHERE categoria = 'Inversión') AS inversiones`))[0];
  r.ganancia = r.ingresos - r.compras - r.gastos;                       // ganancia = ingresos - compras de metal - gastos
  r.margen = Number(r.ingresos) > 0 ? (r.ganancia / r.ingresos) * 100 : 0;
  return r;
};
exports.margenes = () => q('SELECT nombre, precio, costo, stock, round((precio - costo) / NULLIF(precio,0) * 100, 1) AS margen FROM productos WHERE activo ORDER BY margen DESC, nombre');
exports.proveedores = () => q('SELECT * FROM proveedores ORDER BY id_proveedor');
exports.addProveedor = (d) => db.query('INSERT INTO proveedores (nombre,contacto,telefono,ciudad,material) VALUES ($1,$2,$3,$4,$5)', [d.nombre, d.contacto, d.telefono, d.ciudad, d.material]);
exports.compras = () => q('SELECT c.*, p.nombre AS proveedor, m.nombre AS metal FROM compras c JOIN proveedores p ON p.id_proveedor = c.id_proveedor JOIN metales m ON m.id_metal = c.id_metal ORDER BY c.id_compra DESC');
exports.addCompra = async (d) => {   // registra la compra y SUMA el metal al inventario
  const c = await db.connect();
  try {
    await c.query('BEGIN');
    await c.query('INSERT INTO compras (id_proveedor,id_metal,kg,costo_total,pagado) VALUES ($1,$2,$3,$4,$5)', [d.id_proveedor, d.id_metal, d.kg, d.costo_total, !!d.pagado]);
    await c.query('UPDATE metales SET stock_kg = stock_kg + $1 WHERE id_metal = $2', [d.kg, d.id_metal]);
    await c.query('COMMIT');
  } catch (e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
};
exports.pagarCompra = (id) => db.query('UPDATE compras SET pagado = true WHERE id_compra = $1', [id]);
exports.gastos = () => q('SELECT * FROM gastos ORDER BY fecha DESC, id_gasto DESC');
exports.addGasto = (d) => db.query('INSERT INTO gastos (concepto,categoria,monto) VALUES ($1,$2,$3)', [d.concepto, d.categoria, d.monto]);
exports.cobrar = () => q("SELECT p.id_pedido, p.fecha, p.total, p.estado, u.nombre AS cliente FROM pedidos p JOIN usuarios u ON u.id_usuario = p.id_usuario WHERE p.pagado = false AND p.estado <> 'Cancelado' ORDER BY p.id_pedido");
exports.pagar = () => q('SELECT c.id_compra, c.fecha, c.costo_total, p.nombre AS proveedor FROM compras c JOIN proveedores p ON p.id_proveedor = c.id_proveedor WHERE c.pagado = false ORDER BY c.id_compra');
exports.cobrarPedido = (id) => db.query('UPDATE pedidos SET pagado = true WHERE id_pedido = $1', [id]);
exports.lotes = () => q('SELECT l.*, p.nombre AS producto, (SELECT string_agg(m.nombre || \' \' || cm.kg_usados || \' kg\', \', \') FROM consumo_metal cm JOIN metales m ON m.id_metal = cm.id_metal WHERE cm.id_lote = l.id_lote) AS metales FROM lotes_produccion l JOIN productos p ON p.id_producto = l.id_producto ORDER BY l.id_lote DESC');
exports.addLote = async (d) => {     // crea el lote y DESCUENTA el metal usado del inventario
  const c = await db.connect();
  try {
    await c.query('BEGIN');
    const m = (await c.query('SELECT stock_kg FROM metales WHERE id_metal = $1 FOR UPDATE', [d.id_metal])).rows[0];
    if (!m || Number(m.stock_kg) < Number(d.kg)) throw new Error('No hay suficiente metal en inventario');
    const l = (await c.query('INSERT INTO lotes_produccion (id_producto,cantidad) VALUES ($1,$2) RETURNING id_lote', [d.id_producto, d.cantidad])).rows[0];
    await c.query('INSERT INTO consumo_metal (id_metal,id_lote,kg_usados) VALUES ($1,$2,$3)', [d.id_metal, l.id_lote, d.kg]);
    await c.query('UPDATE metales SET stock_kg = stock_kg - $1 WHERE id_metal = $2', [d.kg, d.id_metal]);
    await c.query('COMMIT');
  } catch (e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
};
exports.finalizarLote = async (id) => {   // al terminar, las piezas fabricadas suman al stock del producto
  const l = (await q("UPDATE lotes_produccion SET estado = 'Terminado', fecha_fin = CURRENT_DATE WHERE id_lote = $1 AND estado <> 'Terminado' RETURNING id_producto, cantidad", [id]))[0];
  if (l) await db.query('UPDATE productos SET stock = stock + $1 WHERE id_producto = $2', [l.cantidad, l.id_producto]);
};
