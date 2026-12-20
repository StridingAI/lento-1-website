/* All numbers transcribed from the Lento 1.0 paper (main.tex / src/*.tex).
   Edit here; the charts read only from this file. null = not reported / unsupported. */
window.LENTO_DATA = {
  // Series identity: colour follows the entity everywhere on the site.
  series: {
    lento: { label: 'Lento (Ours)', cls: 's-lento' },
    astra: { label: 'GPT-6 Astra', cls: 's-astra' },
    qwen:  { label: 'Base Qwen', cls: 's-qwen' },
    prior: { label: 'Prior Open RUAs (Best)', cls: 's-prior' },
    lentoVar: { label: 'Lento variant', cls: 's-lentovar' },
    qwenSft: { label: 'Qwen SFT', cls: 's-qwen' }
  },

  // Fig. 1 (1212): real end-to-end seconds per physical decision (network-excluded).
  runtime: [
    { key: 'astra', label: 'GPT-6 Astra', total: 11.10 },
    { key: 'qwen', label: 'Base Qwen', total: 2.53, infer: 1.42, rest: 1.11 },
    { key: 'lento', label: 'Lento', total: 0.89, infer: 0.50, rest: 0.39 }
  ],

  // Table 1 / Fig. 1 (arXiv v2): all 10 evaluation splits (* = zero-shot unseen).
  radar: {
    axes: ['LIBERO-Pro*', 'RoboCasa-U*', 'RoboPainter-U*', 'VLABench*', 'RoboLab*', 'RoboColiseum*', 'RoboPainter-S', 'RoboCasa-S', 'RoboTwin', 'LIBERO-130'],
    metric: ['SR %', 'SR %', 'Mean IoU', 'SR %', 'SR %', 'Score', 'Mean IoU', 'SR %', 'SR %', 'SR %'],
    lento: [81.25, 10.42, 39.38, 71.00, 63.30, 62.36, 42.97, 47.06, 64.00, 85.38],
    astra: [84.00, 4.17, 20.94, 79.80, 63.89, 76.10, 25.25, 55.88, 54.00, 80.00],
    qwen:  [6.41,  0.00,  0.00, 14.00, 10.56, 32.75,  0.00,  0.00,  1.33,  5.38]
  },

  // Fig. 1 (bottom right): Generalization-Speed Frontier layout + hover facts.
  scatter: [
    { key: 'astra', lines: ['Proprietary RUAs'], subLine: 'GPT-6 Astra', label: 'Proprietary RUAs', sub: 'GPT-6 Astra · slow', x: 0.21, y: 0.77,
      tip: 'GPT-6 Astra: 84.0% zero-shot on LIBERO-Pro, 10.25 s median sim inter-action latency, 11.10 s real E2E (network-excluded).' },
    { key: 'prior', lines: ['Open CoT/RL', 'RUAs'], label: 'Open CoT/RL RUAs', sub: 'PEAR · CaPtain (RL)', x: 0.30, y: 0.44,
      tip: 'Best prior open RUA on LIBERO-Pro: 68.6% (CaPtain). PEAR-27B emits long CoT traces with 3.26 s median sim inter-action latency.' },
    { key: 'qwen', lines: ['Base Qwen (3.3%)'], label: 'Base Qwen (3.3%)', sub: 'zero-shot at I*', x: 0.52, y: 0.16,
      tip: 'Base Qwen at the same Min ARI: 6.41% on LIBERO-Pro, 7.04% averaged over all ten splits.' },
    { key: 'vla', lines: ['Specialist', 'VLAs'], label: 'Specialist VLAs', sub: 'π0.5 · OOD collapse', x: 0.87, y: 0.24,
      tip: 'Demonstration-trained VLAs act fast but often break when layouts, objects or instructions shift (LIBERO-Pro).' },
    { key: 'lento', lines: ['Lento', '(Ours, 27B)'], label: 'Lento (Ours, 27B)', sub: '81.3% OOD · 0.89 s', x: 0.78, y: 0.67,
      tip: 'Lento: 81.25% zero-shot on LIBERO-Pro, 56.71% average across all ten splits (surpassing GPT-6 Astra at 54.40%), 0.57 s median sim inter-action on 1× B300, 0.89 s real E2E latency (12.5× faster than Astra).' }
  ],

  // Table 1: controlled three-seed ARI comparison (GPT-6 Astra zero-shot; Base Qwen at I*).
  table1: {
    aris: ['Single-Turn Open-Loop', 'Relative Motion Only', 'Min ARI (I*)', 'Unconstrained Coding'],
    benches: ['LIBERO-Pro', 'RoboTwin', 'RoboCasa'],
    astra: {
      'LIBERO-Pro': [33.75, 53.75, 81.25, 84.00],
      'RoboTwin':   [5.33, 42.00, 52.00, 54.00],
      'RoboCasa':   [5.33, 20.00, 38.00, 39.33],
      'Overall':    [18.1, 41.2, 61.3, 63.5]
    },
    qwen: { 'LIBERO-Pro': 6.41, 'RoboTwin': 1.33, 'RoboCasa': 0.00, 'Overall': 3.3 }
  },

  // Table 1 (arXiv v2): overall simulation performance (three seeds).
  table2: {
    seen: [
      { name: 'LIBERO-130', emb: 'Single-arm tabletop', metric: 'SR (%)', prior: 74.4, priorBy: 'PEAR', qwen: 5.38, astra: 80.00, lento: 85.38 },
      { name: 'RoboTwin', emb: 'Bimanual tabletop', metric: 'SR (%)', prior: 22.6, priorBy: 'CaPtain', qwen: 1.33, astra: 54.00, lento: 64.00 },
      { name: 'RoboCasa-Seen', emb: 'Wheeled mobile kitchen', metric: 'SR (%)', prior: null, qwen: 0.00, astra: 55.88, lento: 47.06 },
      { name: 'RoboPainter-Seen', emb: '3D brush trajectory', metric: 'Mean IoU', prior: null, qwen: 0.00, astra: 25.25, lento: 42.97 }
    ],
    unseen: [
      { name: 'LIBERO-Pro', emb: 'Single-arm perturbed', metric: 'SR (%)', prior: 68.6, priorBy: 'CaPtain', qwen: 6.41, astra: 84.00, lento: 81.25 },
      { name: 'RoboCasa-Unseen', emb: 'Wheeled mobile OOD', metric: 'SR (%)', prior: null, qwen: 0.00, astra: 4.17, lento: 10.42 },
      { name: 'RoboPainter-Unseen', emb: 'Caoshu & oil brush', metric: 'Mean IoU', prior: null, qwen: 0.00, astra: 20.94, lento: 39.38 },
      { name: 'VLABench', emb: '4-camera single-arm', metric: 'SR (%)', prior: null, qwen: 14.00, astra: 79.80, lento: 71.00 },
      { name: 'RoboLab', emb: 'DROID single-arm', metric: 'SR (%)', prior: 39.3, priorBy: 'RoMA', qwen: 10.56, astra: 63.89, lento: 63.30 },
      { name: 'RoboColiseum', emb: 'Bimanual humanoid', metric: 'Score', prior: null, qwen: 32.75, astra: 76.10, lento: 62.36 }
    ],
    seenAverage: { qwen: 1.68, astra: 53.78, lento: 59.85 },
    unseenAverage: { qwen: 10.62, astra: 54.82, lento: 54.62 },
    average: { qwen: 7.04, astra: 54.40, lento: 56.71 }
  },

  // Table 5 (1211): zero-shot physical Franka evaluation (10 episodes per suite).
  realWorld: {
    suites: ['Multi-Object', 'Lighting Perturb.', 'Tablecloth Perturb.', 'Instruction Follow.', 'Average'],
    qwen:  [70, 20, 20, 10, 30.0],
    lento: [100, 70, 80, 80, 82.5],
    astra: [100, 100, 100, 90, 97.5],
    timing: [
      { model: 'Base Qwen', key: 'qwen', avg: '30.0%', e2e: '2.53 s', ep: '83.4 s' },
      { model: 'Lento (Ours)', key: 'lento', avg: '82.5%', e2e: '0.89 s', ep: '70.8 s', ours: true },
      { model: 'GPT-6 Astra', key: 'astra', avg: '97.5%', e2e: '11.10 s', ep: '165.9 s' }
    ]
  },

  // Table 3: capability-level breakdown (unified 0-100 %).
  table3: {
    caps: ['Target Grounding Accuracy', 'Relative-Motion-Only Success', 'Recovered Success Rate'],
    short: ['① Grounding', '② 3D relative motion', '③ Self-correction'],
    qwen:  [21.07, 0.79, 10.28],
    lento: [60.31, 39.35, 49.42],
    astra: [78.83, 51.21, 47.31]
  },

  // Table 4: general multimodal capability retention.
  table4: {
    benches: ['RealWorldQA', 'ERQA', 'MMMU-Pro', 'IFBench', 'AIME 2026', 'LiveCodeBench v6'],
    groups: ['Multimodal & Spatial QA', 'Multimodal & Spatial QA', 'Multimodal & Spatial QA', 'Reasoning, Coding & Instruction', 'Reasoning, Coding & Instruction', 'Reasoning, Coding & Instruction'],
    qwen:  [83.01, 64.25, 76.18, 72.33, 98.33, 88.93],
    lento: [82.75, 63.75, 74.10, 69.33, 93.96, 84.35]
  },

  // Table 6 (training ablations), LIBERO-only SFT, three seeds. Layout 2-4-4.
  ablation: {
    suites: ['Avg.', 'LIBERO-130', 'LIBERO-Pro', 'RoboLab', 'VLABench'],
    groups: [
      { title: 'Semantic query grounding', take: 'Words + MolmoPoint beat raw pixels: 29.5 → 51.0 avg.',
        rows: [
          { model: 'lentoVar', label: 'Direct\npixel ⟨u,v⟩', v: [29.46, 37.69, 37.50, 26.67, 16.00] },
          { model: 'lento', label: 'Semantic\nquery', v: [51.00, 76.80, 76.20, 35.00, 16.00], ours: true }
        ] },
      { title: 'Min ARI complexity', take: 'Astra barely notices the interface; compact SFT more than doubles at I*.',
        rows: [
          { model: 'astra', label: 'Astra\nfree code', v: [76.92, 80.00, 84.00, 63.89, 79.80] },
          { model: 'astra', label: 'Astra\nI*', v: [74.81, 77.00, 81.25, 61.00, 80.00] },
          { model: 'qwenSft', label: 'Qwen SFT\nfree code', v: [24.45, 31.54, 23.75, 20.00, 22.50] },
          { model: 'lento', label: 'Lento\nI*', v: [51.00, 76.80, 76.20, 35.00, 16.00], ours: true }
        ] },
      { title: 'Closed-loop data & interaction', take: 'Open loop hurts even Astra; offline cells leave Lento at 14.1.',
        rows: [
          { model: 'astra', label: 'Astra\nopen loop', v: [35.47, 67.95, 33.75, 14.17, 26.00] },
          { model: 'astra', label: 'Astra\nclosed loop', v: [76.92, 80.00, 84.00, 63.89, 79.80] },
          { model: 'lentoVar', label: 'Lento\noffline cells', v: [14.08, 30.00, 21.30, 2.50, 2.50] },
          { model: 'lento', label: 'Lento\nclosed loop', v: [51.00, 76.80, 76.20, 35.00, 16.00], ours: true }
        ] }
    ]
  },

  // Fig. 10 serving perf (1212, draw_figure10.py). Median seconds.
  serving: {
    gpus: ['8× A800', '8× H100', '1× B300'],
    decode: {
      '8× A800': [{ k: 'qwen', label: 'Vanilla vLLM', v: 5.71 }, { k: 'lento', label: 'Lento + RUAInfer', v: 0.55 }],
      '8× H100': [{ k: 'qwen', label: 'Vanilla vLLM', v: 4.90 }, { k: 'lento', label: 'Lento + RUAInfer', v: 0.31 }],
      '1× B300': [{ k: 'qwen', label: 'Vanilla vLLM', v: 4.16 }, { k: 'prior', label: 'PEAR-27B (long CoT)', v: 3.02 }, { k: 'lento', label: 'Lento + RUAInfer', v: 0.093 }]
    },
    e2e: {
      '8× A800': [{ k: 'qwen', label: 'Vanilla vLLM', v: 7.75 }, { k: 'lento', label: 'Lento + RUAInfer', v: 1.92 }],
      '8× H100': [{ k: 'qwen', label: 'Vanilla vLLM', v: 6.26 }, { k: 'lento', label: 'Lento + RUAInfer', v: 0.93 }],
      '1× B300': [{ k: 'astra', label: 'GPT-6 Astra', v: 10.25 }, { k: 'qwen', label: 'Vanilla vLLM', v: 5.81 }, { k: 'prior', label: 'PEAR-27B', v: 3.26 }, { k: 'lento', label: 'Lento + RUAInfer', v: 0.57 }]
    }
  }
};
