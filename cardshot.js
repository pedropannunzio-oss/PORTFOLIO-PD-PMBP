const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport:{width:1400,height:1000}});
  await p.goto('http://127.0.0.1:8799/mapas.html',{waitUntil:'load'});
  await p.waitForTimeout(2500);
  const el = await p.$('a[href="producaohis/index.html"]');
  if (el) { await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await el.screenshot({path:'/tmp/card28.png'}); console.log('card capturado'); }
  else console.log('card NAO encontrado');
  await b.close();
})();
