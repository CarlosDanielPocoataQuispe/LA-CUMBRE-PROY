// Rutas de los diseños adaptados. Cada diseño se ve dentro de una pestaña (/p/<vista>?embed=1).
const r = require('express').Router();
const { pestanas, antiguas } = require('../data/pestanas');
const vistas = [...new Set(pestanas.flatMap((p) => (p.subs || []).map((s) => s.vista)).concat(['guia9']))];
vistas.forEach((v) => r.get('/p/' + v, (req, res) => res.render('disenos/' + v, { embed: !!req.query.embed })));
pestanas.filter((p) => p.shell).forEach((p) => r.get(p.ruta, (req, res) => res.render('shell', { tab: p })));
Object.entries(antiguas).forEach(([a, b]) => r.get(a, (req, res) => res.redirect(b)));
module.exports = r;
