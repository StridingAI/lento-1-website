/* Interactive PPT-derived diagrams for Lento 1.0 (from rbrain_overview_1211.pptx):
   1. #invertedUWidget  — Slide 2: Inverted-U Effect of ARIs
   2. #minAriWidget     — Slide 3: Minimal-Complete ARI (I*) & Closed-Loop Cell
   3. #ruainferWidget   — Slide 4: RUAInfer Cloud & Cloud-Edge Acceleration
   4. #realWorldChart   — Table 5: Zero-Shot Physical Franka Evaluation */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* =========================================================
     1. Interactive Inverted-U Effect of ARIs (Slide 2)
     ========================================================= */
  const iuHost = $('#invertedUWidget');
  if (iuHost) {
    const regimes = [
      {
        id: 'open-loop', label: 'Open Loop', astra: '18.1%', lento: '~13%',
        zone: 'Direct Pose', badge: 'High Approximation Bias', badgeCls: 'terra',
        x: 118, yA: 274, yL: 294,
        desc: 'Single-turn open-loop scripts lack closed-loop visual feedback and retries. Even GPT-6 Astra drops to 18.1% because unrecoverable execution errors accumulate.'
      },
      {
        id: 'rel-motion', label: '3D Relative Motion', astra: '41.2%', lento: '~29%',
        zone: 'Direct Pose', badge: 'Moderate Approximation Bias', badgeCls: 'terra',
        x: 278, yA: 192, yL: 236,
        desc: 'Removing grounded reaching (move_pose) forces every approach into relative displacements. Expressivity improves over open-loop, but bias still caps GPT-6 Astra at 41.2%.'
      },
      {
        id: 'min-ari', label: 'Minimal-Complete ARI I* ★', astra: '61.3%', lento: '54.4% Peak',
        zone: 'Minimal-Complete Regime', badge: 'Optimal Bias-Variance Sweet Spot', badgeCls: 'jade',
        x: 452, yA: 114, yL: 141,
        desc: 'Expressivity saturation point: GPT-6 Astra retains 96.5% of its unconstrained ceiling (61.3% vs 63.5%), while minimal canonical primitives minimize learning variance so compact 27B Lento peaks.'
      },
      {
        id: 'unconstrained', label: 'Unconstrained Coding', astra: '63.5%', lento: '~24.5%',
        zone: 'Toolkits & Unconstrained Coding', badge: 'High Learning Variance', badgeCls: 'ochre',
        x: 816, yA: 100, yL: 262,
        desc: 'Redundant APIs and free-form Python give the same physical motion many spellings, adding only +2.2 pp to Astra while inflating finite-data variance and halving compact SFT accuracy.'
      }
    ];

    let activeIdx = 2;
    let showBias = true, showVar = true;

    iuHost.innerHTML = `
      <div class="ix-head">
        <p class="ix-title">Interactive Inverted-U Effect of Agent-Robot Interfaces</p>
        <div class="ix-pills" id="iuControls">
          <button type="button" class="ix-pill terra" id="iuBiasBtn" aria-pressed="true">Approximation Bias</button>
          <button type="button" class="ix-pill ochre" id="iuVarBtn" aria-pressed="true">Learning Variance</button>
        </div>
      </div>
      <div class="ix-pills" id="iuTabs" style="margin-bottom:12px">
        ${regimes.map((r, i) => `<button type="button" class="ix-pill${i === 2 ? ' jade' : ''}" data-i="${i}" aria-pressed="${i === 2}">${r.label}</button>`).join('')}
      </div>
      <div class="ix-svg-wrap">
        <svg viewBox="0 0 920 404" role="img" aria-label="Interactive Inverted-U Effect of ARIs">
          <defs>
            <pattern id="iuHatchBias" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--terra)" stroke-width="2" stroke-opacity="0.28"/>
            </pattern>
            <pattern id="iuHatchVar" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--ochre)" stroke-width="2" stroke-opacity="0.28"/>
            </pattern>
            <marker id="iuArrowAxis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--ink)"/>
            </marker>
          </defs>

          <!-- Regime background bands -->
          <rect x="74" y="34" width="234" height="310" fill="var(--bg)" fill-opacity="0.5"/>
          <rect x="308" y="34" width="276" height="310" fill="var(--jade-soft)"/>
          <rect x="584" y="34" width="290" height="310" fill="var(--bg)" fill-opacity="0.5"/>

          <!-- Horizontal gridlines -->
          <g stroke="var(--grid)" stroke-dasharray="4 4">
            <line x1="74" y1="56" x2="874" y2="56"/>
            <line x1="74" y1="128" x2="874" y2="128"/>
            <line x1="74" y1="200" x2="874" y2="200"/>
            <line x1="74" y1="272" x2="874" y2="272"/>
          </g>
          <!-- Ceiling dashed line -->
          <line x1="74" y1="100" x2="874" y2="100" stroke="var(--s-astra)" stroke-opacity="0.45" stroke-dasharray="5 5"/>

          <!-- Hatched Approximation Bias region (between ceiling and Astra curve) -->
          <g id="iuBiasLayer">
            <path d="M118,100 L452,100 L452,114 C370,126 320,162 278,192 C215,236 168,268 118,274 Z" fill="url(#iuHatchBias)"/>
            <text x="218" y="138" text-anchor="middle" fill="var(--terra)" font-family="var(--display)" font-weight="700" font-size="16">Approximation Bias</text>
            <line x1="218" y1="104" x2="218" y2="220" stroke="var(--terra)" stroke-width="1.6" stroke-dasharray="3 3"/>
          </g>

          <!-- Hatched Learning Variance region (between Astra curve and Lento curve) -->
          <g id="iuVarLayer">
            <path d="M118,274 C168,268 215,236 278,192 C320,162 370,126 452,114 C560,102 680,100 835,100 L835,268 C720,236 565,160 452,141 C375,152 325,204 278,236 C215,274 165,288 118,294 Z" fill="url(#iuHatchVar)"/>
            <text x="708" y="144" text-anchor="middle" fill="var(--ochre)" font-family="var(--display)" font-weight="700" font-size="16">Learning Variance</text>
            <line x1="708" y1="104" x2="708" y2="226" stroke="var(--ochre)" stroke-width="1.6"/>
          </g>

          <!-- Curves -->
          <path d="M118,274 C168,268 215,236 278,192 C320,162 370,126 452,114 C560,102 680,100 845,100"
                fill="none" stroke="var(--s-astra)" stroke-width="3.2" stroke-dasharray="9 6" stroke-linecap="round"/>
          <path d="M118,294 C168,286 218,270 278,236 C332,205 385,148 452,141 C545,134 690,224 845,272"
                fill="none" stroke="var(--jade)" stroke-width="3.6" stroke-linecap="round"/>

          <!-- Active vertical guide -->
          <line id="iuGuide" x1="452" y1="40" x2="452" y2="344" stroke="var(--ink)" stroke-opacity="0.28" stroke-dasharray="4 4"/>

          <!-- Axes -->
          <line x1="74" y1="344" x2="884" y2="344" stroke="var(--ink)" stroke-width="2" marker-end="url(#iuArrowAxis)"/>
          <line x1="74" y1="344" x2="74" y2="28" stroke="var(--ink)" stroke-width="2" marker-end="url(#iuArrowAxis)"/>
          <line x1="308" y1="344" x2="308" y2="354" stroke="var(--ink)" stroke-width="1.6"/>
          <line x1="584" y1="344" x2="584" y2="354" stroke="var(--ink)" stroke-width="1.6"/>

          <!-- Y ticks -->
          <g fill="var(--ink)" font-family="var(--display)" font-weight="600" font-size="13" text-anchor="end">
            <text x="64" y="61">80</text><text x="64" y="133">60</text>
            <text x="64" y="205">40</text><text x="64" y="277">20</text><text x="64" y="349">0</text>
          </g>
          <text x="86" y="32" fill="var(--ink)" font-family="var(--display)" font-style="italic" font-size="13.5">Success Rate (%)</text>
          <text x="872" y="332" text-anchor="end" fill="var(--ink)" font-family="var(--display)" font-style="italic" font-size="13">Agent-Robot Interface (ARI) Complexity</text>

          <!-- Regime labels -->
          <text x="191" y="380" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-weight="600" font-size="13.5">Direct Pose</text>
          <text x="446" y="380" text-anchor="middle" fill="var(--jade)" font-family="var(--display)" font-weight="700" font-size="14">Minimal-Complete Regime</text>
          <text x="730" y="380" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-weight="600" font-size="13.5">Toolkits &amp; Unconstrained Coding</text>

          <!-- Legend -->
          <g transform="translate(334,274)">
            <line x1="0" y1="12" x2="48" y2="12" stroke="var(--s-astra)" stroke-width="3" stroke-dasharray="8 5"/>
            <circle cx="24" cy="12" r="6" fill="var(--surface)" stroke="var(--s-astra)" stroke-width="2.5"/>
            <text x="58" y="17" fill="var(--s-astra)" font-family="var(--display)" font-weight="700" font-size="14">GPT-6 Astra</text>
            <line x1="0" y1="38" x2="48" y2="38" stroke="var(--jade)" stroke-width="3.2"/>
            <circle cx="24" cy="38" r="7.5" fill="var(--jade)"/>
            <text x="24" y="42" text-anchor="middle" fill="#fff" font-size="10">★</text>
            <text x="58" y="43" fill="var(--jade)" font-family="var(--display)" font-weight="700" font-size="14">Lento (27B)</text>
          </g>

          <!-- Interactive clickable nodes -->
          ${regimes.map((r, i) => `
            <g class="iu-node" data-i="${i}" style="cursor:pointer">
              <circle cx="${r.x}" cy="${r.yA}" r="18" fill="transparent"/>
              <circle class="iu-dot-a" cx="${r.x}" cy="${r.yA}" r="8" fill="var(--surface)" stroke="var(--s-astra)" stroke-width="3"/>
              <circle class="iu-dot-l" cx="${r.x}" cy="${r.yL}" r="${i === 2 ? 10 : 6}" fill="var(--jade)" stroke="var(--surface)" stroke-width="2"/>
              ${i === 2 ? `<text x="${r.x}" y="${r.yL + 4}" text-anchor="middle" fill="#fff" font-size="11" pointer-events="none">★</text>` : ''}
              <text x="${r.x}" y="${r.yA - 30}" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-weight="600" font-size="11.5">${r.label.replace(' ★', '')}</text>
              <text x="${r.x}" y="${r.yA - 16}" text-anchor="middle" fill="var(--s-astra)" font-family="var(--mono)" font-weight="600" font-size="11">(${r.astra})</text>
            </g>
          `).join('')}
        </svg>
      </div>
      <div class="ix-readout" id="iuReadout"></div>
    `;

    const syncIU = () => {
      const r = regimes[activeIdx];
      $('#iuGuide', iuHost).setAttribute('x1', r.x);
      $('#iuGuide', iuHost).setAttribute('x2', r.x);
      $('#iuBiasLayer', iuHost).style.opacity = showBias ? '1' : '0.12';
      $('#iuVarLayer', iuHost).style.opacity = showVar ? '1' : '0.12';
      $$('#iuTabs button', iuHost).forEach((b, i) => b.setAttribute('aria-pressed', i === activeIdx));
      $$('.iu-node', iuHost).forEach((g, i) => {
        $('.iu-dot-a', g).setAttribute('r', i === activeIdx ? '10' : '7.5');
      });
      $('#iuReadout', iuHost).innerHTML = `
        <div style="flex:1;min-width:240px"><b>${r.label}</b> · <span class="muted">${r.zone}</span><br>${r.desc}</div>
        <div class="ix-metrics">
          <span class="ix-metric">GPT-6 Astra: ${r.astra}</span>
          <span class="ix-metric jade">Lento: ${r.lento}</span>
          <span class="ix-metric ${r.badgeCls}">${r.badge}</span>
        </div>
      `;
    };
    $$('#iuTabs button', iuHost).forEach(b => b.addEventListener('click', () => { activeIdx = +b.dataset.i; syncIU(); }));
    $$('.iu-node', iuHost).forEach(g => {
      g.addEventListener('click', () => { activeIdx = +g.dataset.i; syncIU(); });
      g.addEventListener('mouseenter', () => { activeIdx = +g.dataset.i; syncIU(); });
    });
    $('#iuBiasBtn', iuHost).addEventListener('click', e => {
      showBias = !showBias; e.currentTarget.setAttribute('aria-pressed', showBias); syncIU();
    });
    $('#iuVarBtn', iuHost).addEventListener('click', e => {
      showVar = !showVar; e.currentTarget.setAttribute('aria-pressed', showVar); syncIU();
    });
    syncIU();
  }

  /* =========================================================
     2. Interactive Minimal-Complete ARI I* (Slide 3)
     ========================================================= */
  const ariHost = $('#minAriWidget');
  if (ariHost) {
    const prims = [
      {
        id: 'ground', sig: 'ground', args: '(query, camera)', role: 'Visual Localization', exts: [],
        code: {
          single: `r = robo.<span class="fn">ground</span>(\n    query="rim of white mug",\n    camera="agentview"\n)`,
          bimanual: `r = robo.<span class="fn">ground</span>(\n    query="left mug handle",\n    camera="head_cam"\n)`,
          mobile: `r = robo.<span class="fn">ground</span>(\n    query="kitchen sink faucet",\n    camera="ego_cam"\n)`
        }
      },
      {
        id: 'move_pose', sig: 'move_pose', args: '(target, ori, gripper)', role: 'Grounded Reaching',
        exts: [{ type: 'mob', label: 'Mobile', text: 'navigate_to' }, { type: 'bi', label: 'Bimanual', text: 'move_pose(..., arm)' }],
        code: {
          single: `r = robo.<span class="fn">move_pose</span>(\n    target={"query": "mug rim", "camera": "agentview",\n            "offset_xyz": [0, 0, 0.05]},\n    gripper=0\n)`,
          bimanual: `r = robo.<span class="fn">move_pose</span>(\n    target={"query": "block top", "camera": "head"},\n    gripper=0, arm="right"\n)`,
          mobile: `r = robo.<span class="fn">navigate_to</span>(\n    target={"query": "stove counter", "camera": "ego"}\n)`
        }
      },
      {
        id: 'move_delta', sig: 'move_delta', args: '(dxyz, rotvec, gripper)', role: '3D Relative Motion',
        exts: [{ type: 'mob', label: 'Mobile', text: 'move_base · move_torso' }, { type: 'bi', label: 'Bimanual', text: 'move_delta(..., arm)' }],
        code: {
          single: `r = robo.<span class="fn">move_delta</span>(\n    dxyz=[0.03, 0.00, -0.03],\n    rotvec=[0, 0, 0], gripper=0\n)`,
          bimanual: `r = robo.<span class="fn">move_delta</span>(\n    dxyz=[0.00, -0.04, 0.02],\n    rotvec=[0, 0, 0], arm="left"\n)`,
          mobile: `r = robo.<span class="fn">move_base</span>(dx=0.25, dy=0.0, dyaw=-0.45)\nr = robo.<span class="fn">move_torso</span>(dz=-0.08)`
        }
      },
      {
        id: 'set_gripper', sig: 'set_gripper', args: '(gripper[, arm])', role: 'Gripper Control', exts: [],
        code: {
          single: `r = robo.<span class="fn">set_gripper</span>(gripper=1, steps=30)`,
          bimanual: `r = robo.<span class="fn">set_gripper</span>(gripper=1, arm="right")`,
          mobile: `r = robo.<span class="fn">set_gripper</span>(gripper=1, steps=30)`
        }
      },
      {
        id: 'finish', sig: 'finish', args: '(status, summary)', role: 'Task Termination', exts: [],
        code: {
          single: `robo.<span class="fn">finish</span>(status="success", summary="mug placed on plate")`,
          bimanual: `robo.<span class="fn">finish</span>(status="success", summary="blocks stacked")`,
          mobile: `robo.<span class="fn">finish</span>(status="success", summary="navigated to sink")`
        }
      }
    ];

    let selPrim = 'move_pose', emb = 'single', outcome = 'ok';

    ariHost.innerHTML = `
      <div class="ix-head">
        <p class="ix-title">Minimal-Complete ARI (Min ARI, <i class="m">I</i>*)</p>
        <div class="ix-pills" id="ariEmbPills">
          <button type="button" class="ix-pill jade" data-emb="single" aria-pressed="true">Single-Arm</button>
          <button type="button" class="ix-pill" data-emb="bimanual" aria-pressed="false">Bimanual</button>
          <button type="button" class="ix-pill ochre" data-emb="mobile" aria-pressed="false">Mobile</button>
        </div>
      </div>
      <div class="ari-grid">
        <div class="ari-col prims">
          <div class="ari-col-h"><span>Core Primitives</span><small class="muted">Click to inspect</small></div>
          ${prims.map(p => `
            <button type="button" class="ari-item" data-prim="${p.id}">
              <div class="ari-item-top">
                <span class="ari-sig">${p.sig}<span>${p.args}</span></span>
                <span class="ari-role">${p.role}</span>
              </div>
              ${p.exts.length ? `<div class="ari-exts">${p.exts.map(e => `<span class="ari-ext ${e.type}"><i>${e.label}</i>${e.text}</span>`).join('')}</div>` : ''}
            </button>
          `).join('')}
        </div>
        <div class="ari-col loop">
          <div class="ari-col-h">
            <span>Closed-Loop Execution &amp; Cell <i class="m">a</i><sub>t</sub></span>
            <div class="ix-pills" id="ariOutcomePills">
              <button type="button" class="ix-pill jade" data-out="ok" aria-pressed="true">✓ Completed</button>
              <button type="button" class="ix-pill terra" data-out="fail" aria-pressed="false">✗ Failed → Recovery</button>
            </div>
          </div>
          <div class="ari-flow">
            <div class="ari-node n-pol" id="ariNodePol">Lento VLM Policy</div>
            <div class="ari-arr">a<sub>t</sub> →</div>
            <div class="ari-node n-har" id="ariNodeHar">Execution Harness</div>
            <div class="ari-arr">r<sub>t</sub> →</div>
            <div class="ari-node n-rec" id="ariNodeRec">Receipt &amp; State</div>
          </div>
          <div class="ari-recovery-bar" id="ariRecBar">← Closed-Loop Self-Correction</div>
          <div class="ari-code-box">
            <div class="ari-code-head">
              <span>Canonical Python Cell <i class="m">a</i><sub>t</sub></span>
              <span class="muted" id="ariCodeTag">move_pose · single-arm</span>
            </div>
            <pre class="ari-code" id="ariCode"></pre>
          </div>
        </div>
      </div>
    `;

    const syncARI = () => {
      const p = prims.find(x => x.id === selPrim);
      $$('.ari-item', ariHost).forEach(el => el.classList.toggle('active', el.dataset.prim === selPrim));
      $$('#ariEmbPills button', ariHost).forEach(b => b.setAttribute('aria-pressed', b.dataset.emb === emb));
      $$('#ariOutcomePills button', ariHost).forEach(b => b.setAttribute('aria-pressed', b.dataset.out === outcome));
      $$('.ari-ext.mob', ariHost).forEach(el => el.classList.toggle('hl-ext', emb === 'mobile'));
      $$('.ari-ext.bi', ariHost).forEach(el => el.classList.toggle('hl-ext', emb === 'bimanual'));
      $('#ariRecBar', ariHost).classList.toggle('active', outcome === 'fail');
      $('#ariNodeRec', ariHost).classList.toggle('lit', outcome === 'fail');
      $('#ariNodeHar', ariHost).classList.toggle('lit', outcome === 'ok');
      $('#ariCodeTag', ariHost).textContent = `${p.sig} · ${emb}`;

      const headLines = p.code[emb].split('\n').map(l => `<span class="ln">${l}</span>`).join('');
      const okCls = outcome === 'ok' ? 'br-ok' : 'br-dim';
      const failCls = outcome === 'fail' ? 'br-fail' : 'br-dim';
      const branch = p.id === 'finish'
        ? `<span class="ln ${okCls}"><span class="cm"># episode terminates cleanly with structured summary</span></span>`
        : `<span class="ln ${okCls}"><span class="kw">if</span> r["result"]["status"] == "completed":</span>` +
          `<span class="ln ${okCls}">    r = robo.<span class="fn">set_gripper</span>(gripper=1)  <span class="cm"># proceed to next stage</span></span>` +
          `<span class="ln ${failCls}"><span class="kw">else</span>:</span>` +
          `<span class="ln ${failCls}">    r = robo.<span class="fn">move_delta</span>(dxyz=[0, 0, 0.08], gripper=0)  <span class="cm"># retract &amp; recover</span></span>`;
      $('#ariCode', ariHost).innerHTML = headLines + '\n' + branch;
    };

    $$('.ari-item', ariHost).forEach(el => el.addEventListener('click', () => { selPrim = el.dataset.prim; syncARI(); }));
    $$('#ariEmbPills button', ariHost).forEach(b => b.addEventListener('click', () => { emb = b.dataset.emb; syncARI(); }));
    $$('#ariOutcomePills button', ariHost).forEach(b => b.addEventListener('click', () => { outcome = b.dataset.out; syncARI(); }));
    syncARI();
  }

  /* =========================================================
     3. Interactive RUAInfer Architecture & Timeline (Slide 4)
     ========================================================= */
  const ruaHost = $('#ruainferWidget');
  if (ruaHost) {
    const cloudInfo = {
      obs: { title: 'Shared Observation Ring Buffer', metric: 'Zero-Copy Ingest', desc: 'Each incoming camera frame enters shared memory once and is read in place by the Policy, Observer, and perception Tools—eliminating duplicate serialization and GPU contention.' },
      policy: { title: 'VLM Policy (Prefix-Stacked KV)', metric: 'Up to 70% KV Cache Hit · 93 ms Decode (44.7×)', desc: 'Splits context into an append-only cached KV prefix (instruction + prior cells/receipts) and a replaceable live tail (current state + images), keeping context bounded within 47.6k tokens.' },
      observer: { title: 'Weight-Sharing Observer', metric: '172 ms Sim / 417 ms Real · >98% Overlapped', desc: 'Reuses the Policy’s resident 27B VLM weights with zero extra memory. Contrasts only a pre-motion old frame against the live new frame (no episode history) to trigger immediate mid-motion stops.' },
      tools: { title: 'Co-Located Perception Tools', metric: 'MolmoPoint · FastSAM-x + SigLIP2', desc: 'Pooled into a unified vLLM runtime on the same GPU under CUDA MPS. Visual features are pre-warmed during arm settling so grounding runs without waiting on image encoding.' }
    };
    let selCloud = 'policy', obsOn = true, overlapOn = true;

    ruaHost.innerHTML = `
      <div class="ix-head">
        <p class="ix-title">Interactive RUAInfer System Architecture &amp; Cloud-Edge Timeline</p>
        <div class="ix-pills">
          <button type="button" class="ix-pill terra" id="ruaObsBtn" aria-pressed="true">Observer: ON</button>
          <button type="button" class="ix-pill jade" id="ruaOvBtn" aria-pressed="true">Pre-Settling Overlap: ON</button>
          <button type="button" class="ix-pill" id="ruaPlayBtn">▶ Replay Timeline</button>
        </div>
      </div>

      <div class="rua-section-label">(a) Cloud Acceleration</div>
      <div class="rua-bus" id="ruaBus">
        <button type="button" class="rua-box" data-c="obs">
          <div class="rua-box-h"><span>Shared Observation</span></div>
          <div class="rua-inner"><span class="rua-chip" style="border-color:var(--terra)">Frame</span></div>
        </button>
        <button type="button" class="rua-box active" data-c="policy">
          <div class="rua-box-h"><span>Policy</span><span class="tag">KV hit ≤ 70%</span></div>
          <div class="rua-inner">
            <span class="rua-chip dark">Cached KV</span>
            <span class="rua-chip dashed">Live tail</span>
          </div>
        </button>
        <button type="button" class="rua-box obs" data-c="observer">
          <div class="rua-box-h"><span>Observer</span><span class="tag">Shared Weights</span></div>
          <div class="rua-inner">
            <span class="rua-chip">Old Frame</span>
            <span style="font:600 11px var(--body);color:var(--muted)">vs.</span>
            <span class="rua-chip dashed">New Frame</span>
          </div>
        </button>
        <button type="button" class="rua-box" data-c="tools">
          <div class="rua-box-h"><span>Tools</span></div>
          <div class="rua-inner"><span class="rua-chip">MolmoPoint · SigLIP2</span></div>
        </button>
      </div>
      <div class="ix-readout" id="ruaCloudReadout" style="margin-top:12px"></div>

      <div class="rua-divider"></div>
      <div class="rua-section-label">(b) Cloud-Edge Acceleration</div>
      <div class="ix-svg-wrap">
        <svg viewBox="0 0 920 264" id="ruaSvg" role="img" aria-label="RUAInfer Cloud-Edge Acceleration Timeline">
          <defs>
            <marker id="ruaArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--terra)"/>
            </marker>
            <marker id="ruaArrInk" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--ink)"/>
            </marker>
          </defs>

          <!-- Lane labels -->
          <rect x="8" y="64" width="76" height="44" rx="8" fill="var(--bg)" stroke="var(--line-strong)"/>
          <text x="46" y="82" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-size="10.5" font-weight="600">EDGE</text>
          <text x="46" y="98" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-size="12.5" font-weight="700">Robot</text>

          <rect x="8" y="122" width="76" height="94" rx="8" fill="var(--bg)" stroke="var(--line-strong)"/>
          <text x="46" y="140" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-size="10.5" font-weight="600">CLOUD</text>
          <text x="46" y="160" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-size="12" font-weight="700">Policy</text>
          <text x="46" y="200" text-anchor="middle" fill="var(--terra)" font-family="var(--display)" font-size="12" font-weight="700">Observer</text>

          <!-- Dashed tracks -->
          <line x1="92" y1="86" x2="904" y2="86" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
          <line x1="92" y1="154" x2="904" y2="154" stroke="var(--line-strong)" stroke-dasharray="4 4"/>
          <line x1="92" y1="196" x2="904" y2="196" stroke="var(--line-strong)" stroke-dasharray="4 4"/>

          <!-- Ghosted w/o Observer comparison row -->
          <g id="ruaGhostRow">
            <text x="540" y="34" text-anchor="end" fill="var(--muted)" font-family="var(--display)" font-size="11.5" font-weight="600">w/o Observer</text>
            <rect x="556" y="18" width="144" height="24" rx="6" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="4 3"/>
            <text x="628" y="34" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-size="11">Execute (wrong)</text>
            <rect x="708" y="18" width="66" height="24" rx="6" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="4 3"/>
            <text x="741" y="34" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-size="11">Plan</text>
            <rect x="782" y="18" width="120" height="24" rx="6" fill="var(--bg)" stroke="var(--muted)" stroke-dasharray="4 3"/>
            <text x="842" y="34" text-anchor="middle" fill="var(--muted)" font-family="var(--display)" font-size="11">Execute</text>
            <line x1="556" y1="10" x2="778" y2="10" stroke="var(--terra)" stroke-width="1.8" marker-end="url(#ruaArr)"/>
            <text x="786" y="14" fill="var(--terra)" font-family="var(--display)" font-size="11.5" font-weight="700">Time Saved</text>
          </g>

          <!-- Overlap highlight box -->
          <g id="ruaOverlapZone">
            <rect x="332" y="58" width="98" height="118" rx="10" fill="var(--terra-soft)" stroke="var(--terra)" stroke-width="1.6" stroke-dasharray="5 4"/>
            <text x="325" y="122" text-anchor="end" fill="var(--terra)" font-family="var(--display)" font-size="11.5" font-weight="700">Overlap</text>
          </g>

          <!-- Policy Plan 1 -->
          <rect x="98" y="138" width="76" height="32" rx="7" fill="#36414B"/>
          <text x="136" y="158" text-anchor="middle" fill="#fff" font-family="var(--display)" font-size="12" font-weight="600">Plan</text>
          <line x1="174" y1="142" x2="188" y2="102" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#ruaArrInk)"/>

          <!-- Robot Execute 1 -->
          <rect x="190" y="70" width="228" height="32" rx="7" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
          <text x="304" y="90" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-size="12.5" font-weight="600">Execute</text>

          <!-- Policy Plan 2 (shifts right when overlap OFF) -->
          <g id="ruaPlan2">
            <rect x="342" y="138" width="96" height="32" rx="7" fill="#36414B"/>
            <text x="390" y="158" text-anchor="middle" fill="#fff" font-family="var(--display)" font-size="12" font-weight="600">Plan</text>
            <line x1="438" y1="142" x2="452" y2="102" stroke="var(--ink)" stroke-width="1.5" marker-end="url(#ruaArrInk)"/>
          </g>

          <!-- Robot Execute 2 + Disturbance -->
          <g id="ruaExec2">
            <rect id="ruaExec2Rect" x="454" y="70" width="102" height="32" rx="7" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>
            <text id="ruaExec2Txt" x="505" y="90" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-size="12" font-weight="600">Execute</text>
            <text x="505" y="118" text-anchor="middle" fill="var(--terra)" font-family="var(--display)" font-size="11.5" font-weight="700">⚡ Disturbance</text>
          </g>

          <!-- Stop & Fast Replan (shown when Observer ON) -->
          <g id="ruaFastRecover">
            <line x1="556" y1="180" x2="556" y2="106" stroke="var(--terra)" stroke-width="1.8" marker-end="url(#ruaArr)"/>
            <text x="548" y="172" text-anchor="end" fill="var(--terra)" font-family="var(--display)" font-size="11.5" font-weight="700">Stop</text>
            <rect x="582" y="138" width="76" height="32" rx="7" fill="#36414B"/>
            <text x="620" y="158" text-anchor="middle" fill="#fff" font-family="var(--display)" font-size="12" font-weight="600">Plan</text>
            <line x1="658" y1="142" x2="672" y2="102" stroke="var(--terra)" stroke-width="1.6" marker-end="url(#ruaArr)"/>
            <rect x="674" y="70" width="166" height="32" rx="7" fill="var(--terra-soft)" stroke="var(--terra)" stroke-width="1.8"/>
            <text x="757" y="90" text-anchor="middle" fill="var(--terra)" font-family="var(--display)" font-size="12.5" font-weight="700">Execute (Recovered)</text>
          </g>

          <!-- Observer ticks -->
          <g id="ruaObsRow">
            ${Array.from({ length: 19 }, (_, i) => {
              const x = 102 + i * 42;
              const isX = i === 10;
              return isX
                ? `<rect x="${x}" y="182" width="28" height="28" rx="6" fill="var(--terra)"/><text x="${x + 14}" y="201" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">✕</text>`
                : `<rect x="${x}" y="182" width="28" height="28" rx="6" fill="var(--surface)" stroke="var(--terra)" stroke-width="1.4"/><text x="${x + 14}" y="201" text-anchor="middle" fill="var(--terra)" font-size="13" font-weight="700">✓</text>`;
            }).join('')}
          </g>

          <!-- Time axis -->
          <line x1="92" y1="240" x2="900" y2="240" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ruaArrInk)"/>
          <text x="46" y="244" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-size="12" font-weight="600">Time</text>

          <!-- Animated playhead -->
          <line id="ruaPlayhead" x1="92" y1="14" x2="92" y2="242" stroke="var(--accent)" stroke-width="2.2" opacity="0"/>
        </svg>
      </div>
      <div class="ix-readout" id="ruaTimelineReadout"></div>
    `;

    const syncRUA = () => {
      const info = cloudInfo[selCloud];
      $$('#ruaBus button', ruaHost).forEach(b => b.classList.toggle('active', b.dataset.c === selCloud));
      $('#ruaCloudReadout', ruaHost).innerHTML = `
        <div style="flex:1;min-width:240px"><b>${info.title}</b><br>${info.desc}</div>
        <span class="ix-metric terra">${info.metric}</span>
      `;
      $('#ruaObsBtn', ruaHost).textContent = `Observer: ${obsOn ? 'ON' : 'OFF'}`;
      $('#ruaObsBtn', ruaHost).setAttribute('aria-pressed', obsOn);
      $('#ruaOvBtn', ruaHost).textContent = `Pre-Settling Overlap: ${overlapOn ? 'ON' : 'OFF'}`;
      $('#ruaOvBtn', ruaHost).setAttribute('aria-pressed', overlapOn);

      $('#ruaOverlapZone', ruaHost).style.opacity = overlapOn ? '1' : '0.12';
      $('#ruaPlan2', ruaHost).setAttribute('transform', overlapOn ? 'translate(0,0)' : 'translate(78,0)');
      $('#ruaExec2', ruaHost).setAttribute('transform', overlapOn ? 'translate(0,0)' : 'translate(78,0)');
      $('#ruaObsRow', ruaHost).style.opacity = obsOn ? '1' : '0.18';
      $('#ruaFastRecover', ruaHost).style.opacity = obsOn ? '1' : '0.12';
      $('#ruaGhostRow', ruaHost).style.opacity = obsOn ? '0.92' : '1';
      $('#ruaExec2Rect', ruaHost).setAttribute('width', obsOn ? '102' : '220');
      $('#ruaExec2Txt', ruaHost).textContent = obsOn ? 'Execute' : 'Execute (blind to disturbance)';
      $('#ruaExec2Txt', ruaHost).setAttribute('x', obsOn ? '505' : '564');

      $('#ruaTimelineReadout', ruaHost).innerHTML = `
        <div style="flex:1;min-width:240px">
          <b>${obsOn ? 'In-Motion Observer Active' : 'Observer Disabled (Blind Execution)'}</b> ·
          <b>${overlapOn ? 'Pre-Settling Overlap Active' : 'Synchronous Post-Stop Upload'}</b><br>
          ${obsOn
            ? 'Continuous pairwise frame checks catch physical drift mid-trajectory and issue an immediate soft-stop—lifting LIBERO-Dynamic from 44.2% to 49.2% and cutting real Franka disturbance episodes from 88.3 s to 78.9 s.'
            : 'Without the Observer, the arm blindly finishes the stale trajectory before replanning, wasting physical travel time and losing moving targets.'}
        </div>
        <div class="ix-metrics">
          <span class="ix-metric ${overlapOn ? 'jade' : ''}">Post-Motion Wait: ${overlapOn ? '97 ms (14.2×)' : '1,380 ms'}</span>
          <span class="ix-metric ${obsOn ? 'terra' : ''}">LIBERO-Dynamic: ${obsOn ? '49.2%' : '44.2%'}</span>
        </div>
      `;
    };

    $$('#ruaBus button', ruaHost).forEach(b => b.addEventListener('click', () => { selCloud = b.dataset.c; syncRUA(); }));
    $('#ruaObsBtn', ruaHost).addEventListener('click', () => { obsOn = !obsOn; syncRUA(); });
    $('#ruaOvBtn', ruaHost).addEventListener('click', () => { overlapOn = !overlapOn; syncRUA(); });
    $('#ruaPlayBtn', ruaHost).addEventListener('click', () => {
      const ph = $('#ruaPlayhead', ruaHost);
      const t0 = performance.now(), dur = 2600;
      ph.setAttribute('opacity', '0.9');
      (function tick(now) {
        const p = Math.min(1, (now - t0) / dur);
        const x = 92 + p * 804;
        ph.setAttribute('x1', x); ph.setAttribute('x2', x);
        if (p < 1) requestAnimationFrame(tick);
        else ph.setAttribute('opacity', '0');
      })(t0);
    });
    syncRUA();
  }

  /* =========================================================
     4. Real-World Quantitative Chart (Table 5, Section 6.4)
     ========================================================= */
  const rwHost = $('#realWorldChart');
  const rwData = window.LENTO_DATA && window.LENTO_DATA.realWorld;
  if (rwHost && rwData) {
    const suites = rwData.suites;
    const cols = [
      { k: 'qwen', label: 'Base Qwen', cls: 'var(--s-qwen)', vals: rwData.qwen },
      { k: 'lento', label: 'Lento (Ours)', cls: 'var(--s-lento)', vals: rwData.lento },
      { k: 'astra', label: 'GPT-6 Astra', cls: 'var(--s-astra)', vals: rwData.astra }
    ];
    const W = 820, H = 260, padL = 42, padR = 16, padT = 26, padB = 42;
    const gW = (W - padL - padR) / suites.length;
    const bW = Math.min(34, (gW - 26) / 3);
    const yOf = v => padT + (1 - v / 100) * (H - padT - padB);
    const y0 = yOf(0);

    let bars = '';
    suites.forEach((name, i) => {
      const cx = padL + i * gW + gW / 2;
      const startX = cx - (3 * bW + 8) / 2;
      if (i === suites.length - 1) {
        bars += `<rect x="${padL + i * gW + 4}" y="${padT - 8}" width="${gW - 8}" height="${y0 - padT + 12}" rx="8" fill="var(--accent-soft)"/>`;
      }
      cols.forEach((c, j) => {
        const v = c.vals[i];
        const x = startX + j * (bW + 4);
        const y = yOf(v);
        const h = Math.max(2, y0 - y);
        bars += `<rect x="${x}" y="${y}" width="${bW}" height="${h}" rx="4" fill="${c.cls}"/>`;
        bars += `<text x="${x + bW / 2}" y="${y - 6}" text-anchor="middle" fill="var(--ink)" font-family="var(--display)" font-size="10.5" font-weight="600">${v % 1 ? v.toFixed(1) : v}%</text>`;
      });
      bars += `<text x="${cx}" y="${H - 14}" text-anchor="middle" fill="${i === suites.length - 1 ? 'var(--ink)' : 'var(--text)'}" font-family="var(--body)" font-size="11.5" font-weight="${i === suites.length - 1 ? '700' : '500'}">${name}</text>`;
    });

    rwHost.innerHTML = `
      <div class="ix-svg-wrap">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Zero-shot physical Franka success rate across four suites">
          ${[0, 25, 50, 75, 100].map(v => `
            <line x1="${padL}" y1="${yOf(v)}" x2="${W - padR}" y2="${yOf(v)}" stroke="var(--grid)"/>
            <text x="${padL - 8}" y="${yOf(v) + 4}" text-anchor="end" fill="var(--muted)" font-family="var(--body)" font-size="11">${v}%</text>
          `).join('')}
          ${bars}
        </svg>
      </div>
      <div class="legend" style="margin-top:6px">
        ${cols.map(c => `<button type="button" style="cursor:default"><span class="key" style="background:${c.cls}"></span>${c.label}</button>`).join('')}
      </div>
      <div class="rw-timing">
        ${rwData.timing.map(t => `
          <div class="rw-card${t.ours ? ' ours' : ''}">
            <h4>${t.model}</h4>
            <div class="rw-nums">
              <div><span>${t.avg}</span><small>Avg. Success</small></div>
              <div><span>${t.e2e}</span><small>E2E Latency</small></div>
              <div><span>${t.ep}</span><small>Episode Time</small></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
})();
