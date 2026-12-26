/* A self-contained, bilingual simulation of Beacon's checkout incident. */
(() => {
  'use strict';
  const root = document.getElementById('incident-demo');
  if (!root || root.querySelector('[data-beacon]')) return;

  const fr = /^fr(?:-|$)/i.test(document.documentElement.lang);
  const t = (en, french) => fr ? french : en;
  const txt = {
    badge: t('Browser simulation', 'Simulation locale'),
    reset: t('Reset', 'Réinitialiser'),
    incident: t('Checkout is unreachable', 'Checkout est inaccessible'),
    routing: t('The selector matches', 'Le sélecteur correspond'),
    recovered: t('Checkout is back online', 'Checkout est à nouveau accessible'),
    expectation: t('The release owner confirmed blue should receive traffic.', 'Le responsable de la livraison confirme que le trafic doit aller vers blue.'),
    selector: t('Service selector', 'Sélecteur du Service'),
    pod: t('Pod labels', 'Labels des Pods'),
    ready: t('Pods ready', 'Pods prêts'),
    endpoints: t('Ready endpoints', 'Points de terminaison prêts'),
    step: t('What would you change?', 'Que modifieriez-vous ?'),
    restart: t('Restart the Pods', 'Redémarrer les Pods'),
    edit: t('Set the Service selector to blue', 'Choisir blue dans le sélecteur du Service'),
    scale: t('Scale to 3 replicas', 'Passer à 3 réplicas'),
    waiting: t('Compare the labels on both sides of the route.', 'Comparez les labels des deux côtés du schéma.'),
    afterRestart: t('The replacement Pods still carry the blue label. The Service still selects green. Try another change.', 'Les nouveaux Pods gardent le label blue. Le Service cible toujours green. Essayez une autre modification.'),
    afterScale: t('All three Pods are ready. None matches green, so the Service still has no endpoints. Try again.', 'Les trois Pods sont prêts, mais aucun ne porte le label green. Le Service reste sans destination. Réessayez.'),
    verifyIntro: t('Test the route', 'Tester le trajet'),
    afterEdit: t('The Service now selects the blue Pods. Check that an HTTP request reaches the application.', 'Le Service cible maintenant les Pods blue. Vérifiez qu’une requête HTTP atteint bien l’application.'),
    check: t('Send a test request', 'Envoyer une requête de test'),
    passed: t('Request verified', 'Requête vérifiée'),
    done: t('The response came through the Service. Changing the selector alone was enough to restore traffic.', 'La réponse est passée par le Service. La correction du sélecteur suffisait pour rétablir le trafic.'),
    again: t('Try another approach', 'Tester une autre approche'),
    label: t('Checkout routing exercise', 'Exercice de routage de Checkout'),
    same: t('Matching labels', 'Labels concordants'),
    different: t('Mismatched labels', 'Labels différents')
  };
  root.innerHTML = `
    <style>
    #incident-demo{container-type:inline-size;text-align:left;isolation:isolate}
    #incident-demo [hidden]{display:none!important}
    #incident-demo *{box-sizing:border-box}
    #incident-demo .bn-shell{--ink:#10273a;--teal:#006c61;--mint:#8defcb;--amber:#ffb970;--mono:ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",monospace;display:grid;grid-template-columns:1.13fr 1fr;border:1px solid #c7d7d4;background:white;border-radius:20px;overflow:hidden;font-size:16px;line-height:1.5;color:var(--ink);letter-spacing:normal}
    #incident-demo .bn-left,#incident-demo .bn-right{min-width:0;padding:clamp(20px,3cqi,36px);display:flex;flex-direction:column;justify-content:center;gap:16px}
    #incident-demo .bn-left{background:var(--ink);color:#fff;--signal:var(--amber)}
    #incident-demo .bn-left.bn-ok{--signal:var(--mint)}
    #incident-demo .bn-row{display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap}
    #incident-demo .bn-tag{font:600 12px/1.5 var(--mono);letter-spacing:.07em;color:var(--mint);text-transform:uppercase}
    #incident-demo .bn-title{display:block;color:inherit;font:inherit;font-weight:720;font-size:clamp(21px,2.4cqi,28px);line-height:1.2;letter-spacing:-.03em;margin:0 0 8px;padding:0;border:0;text-transform:none}
    #incident-demo .bn-intro{color:#d2e0eb;display:block;font-size:15px;line-height:1.45}
    #incident-demo .bn-path{display:grid;grid-template-columns:minmax(0,1fr) clamp(52px,7cqi,94px) minmax(0,1fr);align-items:center}
    #incident-demo .bn-node{display:grid;gap:5px;padding:13px 15px;border-radius:10px;border:1px solid #486071;background:#1a3549;min-width:0}
    #incident-demo .bn-node>span{font-size:13px;color:#d2e0eb;line-height:1.25}
    #incident-demo .bn-node>code,#incident-demo .bn-log{font:600 14px/1.45 var(--mono);background:none;color:var(--mint);border:0;padding:0;white-space:normal;overflow-wrap:anywhere}
    #incident-demo .bn-node:first-child>code{color:var(--signal)}
    #incident-demo .bn-wire{display:flex;align-items:center;justify-content:center;color:var(--signal)}
    #incident-demo .bn-wire::before,#incident-demo .bn-wire::after{content:'';flex:1;border-top:2px dashed currentColor}
    #incident-demo .bn-ok .bn-wire::before,#incident-demo .bn-ok .bn-wire::after{border-top-style:solid}
    #incident-demo .bn-mark{display:grid;place-items:center;flex:none;width:26px;height:26px;border:1px solid currentColor;border-radius:50%;font:700 18px/1 system-ui}
    #incident-demo .bn-counts{display:flex;flex-wrap:wrap;gap:10px 24px;border-top:1px solid #425c6c;padding-top:14px}
    #incident-demo .bn-counts>span{display:flex;align-items:center;gap:9px;color:#e0eaf0;font-size:14px}
    #incident-demo .bn-counts b{font:600 18px/1.2 var(--mono);color:var(--mint)}
    #incident-demo .bn-counts span:last-child b{color:var(--signal)}
    #incident-demo .bn-step{font-size:19px;font-weight:700;line-height:1.25;letter-spacing:-.015em}
    #incident-demo .bn-stack{display:grid;gap:9px}
    #incident-demo button{appearance:none;display:flex;justify-content:flex-start;align-items:center;gap:10px;font:inherit;font-size:15px;line-height:1.35;font-weight:600;text-align:left;letter-spacing:0;text-transform:none;white-space:normal;min-height:44px;background:white;color:var(--ink);border:1px solid #b7ccc8;padding:10px 14px;margin:0;border-radius:9px;cursor:pointer;box-shadow:none;width:100%;height:auto}
    #incident-demo button:hover{border-color:var(--teal);background:#effaf7}
    #incident-demo button:focus-visible{outline:3px solid #0072bf;outline-offset:3px}
    #incident-demo button.bn-reset{font-size:14px;text-decoration:underline;text-underline-offset:4px;width:auto;min-height:36px;border:0;background:transparent;color:#fff;padding:0 2px}
    #incident-demo button.bn-reset:hover{color:var(--mint)}
    #incident-demo button.bn-reset:focus-visible{outline-color:var(--amber)}
    #incident-demo .bn-choice{flex:none;color:var(--teal);font:600 13px/1.45 var(--mono)}
    #incident-demo .bn-info{border-inline-start:3px solid #86cbbb;padding-inline-start:12px;color:#385463;font-size:15px;line-height:1.45}
    #incident-demo .bn-info.bn-retry{border-color:#d77719}
    #incident-demo .bn-log{padding:14px 16px;background:var(--ink);font-weight:500;white-space:pre-wrap;border-radius:9px;margin:0}
    #incident-demo button.bn-check{background:var(--teal);color:white;border-color:var(--teal);justify-content:center}
    #incident-demo button.bn-check:hover{background:#004e46}
    @container(max-width:800px){#incident-demo .bn-shell{grid-template-columns:1fr}#incident-demo .bn-left,#incident-demo .bn-right{padding:22px;gap:14px}}
    @container(max-width:450px){#incident-demo .bn-left,#incident-demo .bn-right{padding:16px}#incident-demo .bn-path{grid-template-columns:1fr;gap:0}#incident-demo .bn-node{grid-template-columns:1fr auto;align-items:center;padding:11px 10px}#incident-demo .bn-wire{height:39px;flex-direction:column}#incident-demo .bn-wire::before,#incident-demo .bn-wire::after{border-top:none;border-left:2px dashed currentColor}#incident-demo .bn-ok .bn-wire::before,#incident-demo .bn-ok .bn-wire::after{border-left-style:solid}#incident-demo .bn-counts{gap:10px 14px}#incident-demo .bn-node>code{font-size:13px}}
    @supports not (container-type:inline-size){@media(max-width:930px){#incident-demo .bn-shell,#incident-demo .bn-path{grid-template-columns:1fr}}}
    </style>
    <div data-beacon class="bn-shell" role="group" aria-label="${txt.label}">
      <div class="bn-left">
        <div class="bn-row"><span class="bn-tag">${txt.badge}</span><button type="button" class="bn-reset" data-do="reset">${txt.reset}</button></div>
        <div><strong class="bn-title"></strong><span class="bn-intro">${txt.expectation}</span></div>
        <div class="bn-path">
          <div class="bn-node"><span>${txt.selector}</span><code class="bn-selector"></code></div>
          <div class="bn-wire" role="img"><span class="bn-mark" aria-hidden="true"></span></div>
          <div class="bn-node"><span>${txt.pod}</span><code>track=blue</code></div>
        </div>
        <div class="bn-counts"><span><b class="bn-ready"></b>${txt.ready}</span><span><b class="bn-endpoints"></b>${txt.endpoints}</span></div>
      </div>
      <div class="bn-right">
        <div class="bn-step" id="bn-step"></div>
        <div class="bn-stack" role="group" aria-labelledby="bn-step">
        ${['restart','edit','scale'].map((action,i)=>`<button type="button" data-do="${action}"><span class="bn-choice" aria-hidden="true">${'ABC'[i]}</span>${txt[action]}</button>`).join('')}
        </div>
        <pre class="bn-log" hidden></pre>
        <div class="bn-info" role="status" aria-atomic="true"></div>
        <button type="button" data-do="check" class="bn-check" hidden>${txt.check}</button>
        <button type="button" data-do="again" hidden>${txt.again}</button>
      </div>
    </div>`;

  const el = key => root.querySelector('.bn-' + key);
  const btn = action => root.querySelector('[data-do="' + action + '"]');
  let replicas, selected, verified;
  function paint(action) {
    if (action === 'reset' || action === 'again' || !action) {
      replicas = 2;
      selected = 'green';
      verified = false;
    }
    if (action === 'scale') replicas = 3;
    if (action === 'edit') selected = 'blue';
    const endpoints = selected === 'blue' ? replicas : 0;
    const matched = endpoints > 0;
    if (action === 'check' && matched) verified = true;
    el('title').textContent = verified ? txt.recovered : matched ? txt.routing : txt.incident;
    el('left').classList.toggle('bn-ok', matched);
    el('selector').textContent = 'track=' + selected;
    el('wire').setAttribute('aria-label', matched ? txt.same : txt.different);
    el('mark').textContent = matched ? '✓' : '×';
    el('ready').textContent = replicas + '/' + replicas;
    el('endpoints').textContent = String(endpoints);
    el('step').textContent = verified ? txt.passed : matched ? txt.verifyIntro : txt.step;
    el('stack').hidden = matched;
    const reply = 'GET http://checkout.beacon-shop/\nHTTP 200 · checkout-blue-ok';
    el('log').hidden = !verified;
    el('log').textContent = verified ? reply : '';
    el('info').classList.toggle('bn-retry', action === 'restart' || action === 'scale');
    el('info').textContent = verified ? txt.done
      : matched ? txt.afterEdit : action === 'restart' ? txt.afterRestart : action === 'scale' ? txt.afterScale : txt.waiting;
    btn('check').hidden = !matched || verified;
    btn('again').hidden = !verified;
    if (action === 'edit') btn('check').focus();
    if (action === 'check') btn('again').focus();
    if (action === 'again' || action === 'reset') btn('restart').focus();
  }
  for (const action of ['restart','scale','edit','check','again','reset']) {
    btn(action).addEventListener('click', () => paint(action));
  }
  paint();
})();
