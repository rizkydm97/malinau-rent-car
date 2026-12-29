// Foto pratinjau tautan (?jenis=og) dan logo (?jenis=ikon) yang diunggah lewat admin
const URL_DB = 'https://mdjomdnubikllndavvec.supabase.co';
const KEY = 'sb_publishable_lpuSxe5LSFnSgg3PFcps4g_9V04k7hP';
module.exports = async (req, res) => {
  const jenis = req.query.jenis === 'ikon' ? 'ikon' : 'og';
  try {
    const r = await fetch(`${URL_DB}/rest/v1/rental_konten?select=nilai&kunci=eq.${jenis}`, { headers: { apikey: KEY } });
    const [baris] = await r.json();
    const m = /^data:(image\/(?:jpeg|png));base64,(.+)$/.exec((baris && baris.nilai) || '');
    if (m) {
      res.setHeader('Content-Type', m[1]);
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
      return res.end(Buffer.from(m[2], 'base64'));
    }
  } catch (e) { console.error(e); }
  res.writeHead(302, { Location: jenis === 'ikon' ? '/assets/ikon.png' : '/assets/og.jpg' });
  res.end();
};
