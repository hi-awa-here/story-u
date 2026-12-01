(() => {
  const STORAGE_KEY = 'buku_curhat_v1';
  const STICKERS = [
    '🌸', '🌷', '🌻', '🌼', '🌿', '🍀', '🍂', '🌺', '🪻', '💐',
    '✨', '⭐', '🌙', '☀️', '☁️', '🌈', '💧', '🔥', '❄️', '⚡',
    '💛', '🤍', '🩷', '🩵', '🤎', '💌', '🎀', '🧸', '🦋', '🐾',
    '☕', '🍵', '🥐', '🍓', '🍰', '🍨', '🎧', '🎵', '📷', '🕯️',
    '📌', '📎', '✂️', '🔖', '💭'
  ];

  // DOM Elements
  const bookTitleInput = document.getElementById('bookTitleInput');
  const saveStatus = document.getElementById('saveStatus');
  const bookSpreadEl = document.getElementById('bookSpread');
  const leftPageEl = document.getElementById('leftPage');
  const rightPageEl = document.getElementById('rightPage');
  const leftCanvas = document.getElementById('leftCanvas');
  const rightCanvas = document.getElementById('rightCanvas');
  const leftDrawLayer = document.getElementById('leftDrawLayer');
  const rightDrawLayer = document.getElementById('rightDrawLayer');
  const leftPageNum = document.getElementById('leftPageNum');
  const rightPageNum = document.getElementById('rightPageNum');
  const leftDateEl = leftPageEl.querySelector('.page-date');
  const rightDateEl = rightPageEl.querySelector('.page-date');

  const addTextBtn = document.getElementById('addTextBtn');
  const addPhotoBtn = document.getElementById('addPhotoBtn');
  const photoFileInput = document.getElementById('photoFileInput');
  const stickerMenuBtn = document.getElementById('stickerMenuBtn');
  const stickerMenu = document.getElementById('stickerMenu');
  const stickerGrid = document.getElementById('stickerGrid');
  const paperMenuBtn = document.getElementById('paperMenuBtn');
  const paperMenu = document.getElementById('paperMenu');

  const prevSpreadBtn = document.getElementById('prevSpreadBtn');
  const nextSpreadBtn = document.getElementById('nextSpreadBtn');
  const addSpreadBtn = document.getElementById('addSpreadBtn');
  const deleteSpreadBtn = document.getElementById('deleteSpreadBtn');
  const pageIndicator = document.getElementById('pageIndicator');
  const fileMenuBtn = document.getElementById('fileMenuBtn');
  const fileMenu = document.getElementById('fileMenu');
  const exportJsonBtn = document.getElementById('exportJsonBtn');
  const importJsonBtn = document.getElementById('importJsonBtn');
  const importJsonInput = document.getElementById('importJsonInput');
  const exportPdfBtn = document.getElementById('exportPdfBtn');
  const exportImageBtn = document.getElementById('exportImageBtn');
  const printBookBtn = document.getElementById('printBookBtn');
  const bookCoverEl = document.querySelector('.book-cover');
  const shareQuickBtn = document.getElementById('shareQuickBtn');
  const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');
  const mobileLeftTab = document.getElementById('mobileLeftTab');
  const mobileRightTab = document.getElementById('mobileRightTab');
  const pageFlipLeaf = document.getElementById('pageFlipLeaf');
  const pageFlipShadow = document.getElementById('pageFlipShadow');
  const edgeLeftBtn = document.getElementById('edgeLeftBtn');
  const edgeRightBtn = document.getElementById('edgeRightBtn');
  const mobileNavCloseBtn = document.getElementById('mobileNavCloseBtn');
  const mobileNavOpenBtn = document.getElementById('mobileNavOpenBtn');
  const drawModeBtn = document.getElementById('drawModeBtn');
  const drawToolbar = document.getElementById('drawToolbar');
  const drawColorInput = document.getElementById('drawColorInput');
  const drawSizeRange = document.getElementById('drawSizeRange');
  const drawUndoBtn = document.getElementById('drawUndoBtn');
  const drawDoneBtn = document.getElementById('drawDoneBtn');

  let drawState = {
    active: false,
    tool: 'pen',
    color: '#2b241e',
    size: 3.5,
  };

  // Inspector Elements
  const inspector = document.getElementById('inspector');
  const inspectorTitle = document.getElementById('inspectorTitle');
  const closeInspectorBtn = document.getElementById('closeInspectorBtn');
  const textControls = document.getElementById('textControls');
  const photoControls = document.getElementById('photoControls');

  const textContentInput = document.getElementById('textContentInput');
  const fontFamilySelect = document.getElementById('fontFamilySelect');
  const textColorInput = document.getElementById('textColorInput');
  const fontSizeRange = document.getElementById('fontSizeRange');
  const fontSizeVal = document.getElementById('fontSizeVal');
  const curveRange = document.getElementById('curveRange');
  const curveVal = document.getElementById('curveVal');
  const boldBtn = document.getElementById('boldBtn');
  const italicBtn = document.getElementById('italicBtn');
  const textBgSelect = document.getElementById('textBgSelect');
  const textRadiusSelect = document.getElementById('textRadiusSelect');

  const photoFrameSelect = document.getElementById('photoFrameSelect');
  const photoCaptionInput = document.getElementById('photoCaptionInput');

  const rotateRange = document.getElementById('rotateRange');
  const rotateVal = document.getElementById('rotateVal');
  const opacityRange = document.getElementById('opacityRange');
  const opacityVal = document.getElementById('opacityVal');
  const bringForwardBtn = document.getElementById('bringForwardBtn');
  const sendBackwardBtn = document.getElementById('sendBackwardBtn');
  const duplicateItemBtn = document.getElementById('duplicateItemBtn');
  const deleteItemBtn = document.getElementById('deleteItemBtn');
  const movePageSelect = document.getElementById('movePageSelect');

  // App State
  let state = loadState();
  let activeSide = 'left';
  let selected = null; // { side: 'left' | 'right', id: string }
  let mobileInspectorOpen = false;
  let saveTimer = null;

  function uid() {
    return 'id_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  function createEmptySpread() {
    return {
      id: uid(),
      left: { dateText: '', items: [] },
      right: { dateText: '', items: [] },
    };
  }

  function createDefaultState() {
    const spread = createEmptySpread();
    spread.left.dateText = 'Hari ini';
    spread.left.items = [
      {
        id: uid(),
        type: 'text',
        x: 10,
        y: 10,
        w: 80,
        h: 22,
        rotation: -2,
        opacity: 100,
        z: 1,
        text: 'Cerita Hari Ini ✨',
        fontFamily: "'Caveat', cursive",
        fontSize: 34,
        color: '#8c3f27',
        curve: 55,
        bold: true,
        italic: false,
        bg: 'none',
      },
      {
        id: uid(),
        type: 'text',
        x: 12,
        y: 38,
        w: 76,
        h: 28,
        rotation: 1,
        opacity: 100,
        z: 2,
        text: 'Tulis curhatanmu di sini, geser ke mana saja, atau tambahkan foto kenanganmu.',
        fontFamily: "'Patrick Hand', cursive",
        fontSize: 20,
        color: '#2d2620',
        curve: 0,
        bold: false,
        italic: false,
        bg: 'sticky-yellow',
      },
      {
        id: uid(),
        type: 'sticker',
        x: 72,
        y: 72,
        w: 16,
        h: 14,
        rotation: 12,
        opacity: 100,
        z: 3,
        emoji: '🌸',
      },
    ];
    spread.right.dateText = 'Catatan Kecil';
    spread.right.items = [
      {
        id: uid(),
        type: 'text',
        x: 14,
        y: 22,
        w: 72,
        h: 22,
        rotation: 0,
        opacity: 100,
        z: 1,
        text: 'Klik "+ Tambah Foto" untuk menempel foto di sini 📷',
        fontFamily: "'Caveat', cursive",
        fontSize: 24,
        color: '#6b5b4d',
        curve: -45,
        bold: false,
        italic: false,
        bg: 'none',
      },
    ];

    return {
      title: 'Buku Curhatku',
      paper: 'lined',
      currentSpreadIndex: 0,
      spreads: [spread],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.spreads) && parsed.spreads.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Gagal memuat data:', e);
    }
    return createDefaultState();
  }

  function scheduleSave() {
    saveStatus.textContent = 'Menyimpan...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        saveStatus.textContent = 'Tersimpan otomatis';
      } catch (e) {
        saveStatus.textContent = 'Penyimpanan penuh (coba hapus foto besar)';
      }
    }, 250);
  }

  function currentSpread() {
    return state.spreads[state.currentSpreadIndex];
  }

  function getSelectedItem() {
    if (!selected) return null;
    const spread = currentSpread();
    const page = spread[selected.side];
    return page.items.find((it) => it.id === selected.id) || null;
  }

  function isMobileSinglePage() {
    return window.innerWidth <= 768;
  }

  function syncEdgeButtons() {
    const idx = state.currentSpreadIndex;
    const lastIdx = state.spreads.length - 1;
    if (isMobileSinglePage()) {
      edgeLeftBtn.disabled = idx === 0 && activeSide === 'left';
      edgeRightBtn.disabled = idx === lastIdx && activeSide === 'right';
    } else {
      edgeLeftBtn.disabled = idx === 0;
      edgeRightBtn.disabled = idx === lastIdx;
    }
  }

  function setActiveSide(side) {
    activeSide = side;
    bookSpreadEl.setAttribute('data-active-side', side);
    leftPageEl.classList.toggle('active-target', side === 'left');
    rightPageEl.classList.toggle('active-target', side === 'right');
    mobileLeftTab.classList.toggle('active', side === 'left');
    mobileRightTab.classList.toggle('active', side === 'right');
    syncEdgeButtons();
  }

  // Render Spread & Pages
  function render() {
    bookTitleInput.value = state.title || 'Buku Curhatku';
    bookCoverEl.setAttribute('data-cover', state.coverColor || 'brown');
    bookSpreadEl.setAttribute('data-paper', state.paper || 'lined');
    const paperCol = state.paperColor || (state.paper === 'vintage' ? '#f4ead5' : '#fcf9f2');
    bookSpreadEl.style.setProperty('--paper-cream', paperCol);

    document.querySelectorAll('#paperMenu .paper-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.paper === state.paper);
    });
    document.querySelectorAll('#paperColorSwatches .swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.paperColor === (state.paperColor || '#fcf9f2'));
    });
    document.querySelectorAll('#coverColorSwatches .swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.coverColor === (state.coverColor || 'brown'));
    });

    const idx = state.currentSpreadIndex;
    const totalPages = state.spreads.length * 2;
    const leftNum = idx * 2 + 1;
    const rightNum = idx * 2 + 2;

    leftPageNum.textContent = leftNum;
    rightPageNum.textContent = rightNum;
    mobileLeftTab.textContent = `Hal. ${leftNum} (Kiri)`;
    mobileRightTab.textContent = `Hal. ${rightNum} (Kanan)`;
    pageIndicator.textContent = `Hal ${leftNum}–${rightNum} / ${totalPages}`;

    prevSpreadBtn.disabled = idx === 0;
    nextSpreadBtn.disabled = idx === state.spreads.length - 1;
    deleteSpreadBtn.disabled = state.spreads.length <= 1;

    const spread = currentSpread();
    leftDateEl.textContent = spread.left.dateText || '';
    rightDateEl.textContent = spread.right.dateText || '';

    renderCanvas(leftCanvas, 'left', spread.left.items);
    renderCanvas(rightCanvas, 'right', spread.right.items);
    renderDrawLayer(leftDrawLayer, spread.left.strokes || []);
    renderDrawLayer(rightDrawLayer, spread.right.strokes || []);

    setActiveSide(activeSide);
    syncInspector();
  }

  function renderCanvas(container, side, items) {
    container.innerHTML = '';
    const sorted = [...items].sort((a, b) => (a.z || 1) - (b.z || 1));

    for (const item of sorted) {
      const el = document.createElement('div');
      el.className = 'canvas-item';
      if (selected && selected.side === side && selected.id === item.id) {
        el.classList.add('selected');
      }
      el.dataset.id = item.id;
      el.dataset.side = side;

      el.style.left = item.x + '%';
      el.style.top = item.y + '%';
      el.style.width = item.w + '%';
      el.style.height = item.h + '%';
      el.style.zIndex = item.z || 1;
      el.style.opacity = (item.opacity ?? 100) / 100;
      el.style.transform = `rotate(${item.rotation || 0}deg)`;

      // Content
      if (item.type === 'photo') {
        el.appendChild(buildPhotoNode(item));
      } else if (item.type === 'text') {
        el.appendChild(buildTextNode(item, side));
      } else if (item.type === 'sticker') {
        el.appendChild(buildStickerNode(item, side));
      }

      // Handles
      const handles = ['nw', 'ne', 'sw', 'se', 'e', 'w', 'rotate'];
      for (const h of handles) {
        const handle = document.createElement('div');
        handle.className = `handle handle-${h}`;
        handle.dataset.handle = h;
        el.appendChild(handle);
      }

      // Floating Quick Action Pill (Edit icon for mobile, inline text edit, delete)
      const quickBar = document.createElement('div');
      quickBar.className = 'item-quick-actions';
      quickBar.addEventListener('pointerdown', (e) => e.stopPropagation());

      if (item.type === 'text') {
        const inlineBtn = document.createElement('button');
        inlineBtn.type = 'button';
        inlineBtn.className = 'quick-action-btn';
        inlineBtn.textContent = 'Ubah Teks';
        inlineBtn.title = 'Ubah isi teks langsung di halaman';
        inlineBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          startInlineTextEdit(el, side, item);
        });
        quickBar.appendChild(inlineBtn);
      }

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'quick-action-btn quick-open-inspector';
      editBtn.textContent = 'Edit';
      editBtn.title = 'Buka panel edit properti';
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileInspectorOpen = true;
        syncInspector();
      });
      quickBar.appendChild(editBtn);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'quick-action-btn danger';
      delBtn.textContent = 'Hapus';
      delBtn.title = 'Hapus elemen';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selected = { side, id: item.id };
        deleteSelected();
      });
      quickBar.appendChild(delBtn);

      el.appendChild(quickBar);

      attachItemInteractions(el, side, item.id);
      container.appendChild(el);
    }
  }

  function buildPhotoNode(item) {
    const box = document.createElement('div');
    const frame = item.frame || 'polaroid';
    box.className = `photo-box photo-frame-${frame}`;

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || 'Foto kenangan';
    box.appendChild(img);

    if (frame === 'polaroid' && item.caption) {
      const cap = document.createElement('div');
      cap.className = 'photo-caption';
      cap.textContent = item.caption;
      box.appendChild(cap);
    }
    return box;
  }

  function getCanvasRect(side) {
    const primary = (side === 'left' ? leftCanvas : rightCanvas).getBoundingClientRect();
    if (primary.width > 0 && primary.height > 0) return primary;
    const fallback = (side === 'left' ? rightCanvas : leftCanvas).getBoundingClientRect();
    if (fallback.width > 0 && fallback.height > 0) return fallback;
    return { width: 420, height: 520 };
  }

  let measureCtx = null;
  function measureTextWidth(item) {
    if (!measureCtx) {
      const c = document.createElement('canvas');
      measureCtx = c.getContext('2d');
    }
    const fontSize = item.fontSize || 24;
    const weight = item.bold ? '700' : '400';
    const style = item.italic ? 'italic' : 'normal';
    const family = item.fontFamily || "'Caveat', cursive";
    measureCtx.font = `${style} ${weight} ${fontSize}px ${family}`;
    const lines = String(item.text || ' ').split('\n');
    return Math.max(...lines.map((l) => measureCtx.measureText(l || ' ').width), fontSize * 1.2);
  }

  function wrapTextLines(item, maxLineWidth) {
    measureTextWidth(item);
    const paragraphs = String(item.text || '').split('\n');
    const wrapped = [];

    for (const para of paragraphs) {
      if (!para) {
        wrapped.push('');
        continue;
      }
      const words = para.split(/(\s+)/);
      let current = '';

      for (const token of words) {
        const candidate = current + token;
        if (measureCtx.measureText(candidate).width <= maxLineWidth) {
          current = candidate;
        } else if (!current.trim() && measureCtx.measureText(token).width > maxLineWidth) {
          // Break single extra-long word character by character
          let chunk = '';
          for (const ch of token) {
            if (measureCtx.measureText(chunk + ch).width > maxLineWidth && chunk) {
              wrapped.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          if (current.trim()) wrapped.push(current.trimEnd());
          current = token.trimStart();
        }
      }
      if (current || wrapped.length === 0) {
        wrapped.push(current.trimEnd());
      }
    }
    return wrapped.length ? wrapped : [''];
  }

  function getCurvedMetrics(item, maxPxWidth) {
    const curve = Number(item.curve || 0);
    const fontSize = item.fontSize || 24;
    const textW = measureTextWidth(item);
    const minVbW = Math.max(24, fontSize * 2);
    const vbW = item.customWidth
      ? Math.round(clamp(maxPxWidth, minVbW, 2000))
      : Math.round(clamp(textW + 24, minVbW, maxPxWidth));
    const lines = wrapTextLines(item, Math.max(20, vbW - 24));
    const lineHeight = Math.round(fontSize * 1.28);
    const bend = (curve / 100) * (vbW * 0.34);
    const arcRise = Math.abs(bend) * 0.55;
    const vbH = Math.round(Math.max(lines.length * lineHeight + arcRise + 14, fontSize * 1.6));
    const startBaseY = (bend > 0 ? arcRise * 0.85 : 0) + fontSize * 1.05 + 4;
    return { vbW, vbH, lines, lineHeight, bend, startBaseY };
  }

  function fitTextItemBox(item, side) {
    if (!item || item.type !== 'text') return;
    const canvasRect = getCanvasRect(side);
    const curve = Number(item.curve || 0);

    if (curve === 0) {
      const measurer = document.createElement('div');
      measurer.style.position = 'fixed';
      measurer.style.visibility = 'hidden';
      measurer.style.pointerEvents = 'none';
      measurer.style.left = '-9999px';
      measurer.style.top = '-9999px';
      measurer.style.boxSizing = 'border-box';
      measurer.style.padding = '6px 12px';
      measurer.style.lineHeight = '1.25';
      measurer.style.whiteSpace = 'pre-wrap';
      measurer.style.wordBreak = 'break-word';
      measurer.style.overflowWrap = 'anywhere';
      if (item.customWidth) {
        measurer.style.width = Math.round((item.w / 100) * canvasRect.width) + 'px';
      } else {
        measurer.style.width = 'max-content';
        measurer.style.maxWidth = Math.round(canvasRect.width * 0.86) + 'px';
      }
      measurer.style.fontFamily = item.fontFamily || "'Caveat', cursive";
      measurer.style.fontSize = (item.fontSize || 24) + 'px';
      measurer.style.fontWeight = item.bold ? '700' : '400';
      measurer.style.fontStyle = item.italic ? 'italic' : 'normal';
      measurer.textContent = item.text || ' ';

      document.body.appendChild(measurer);
      const rect = measurer.getBoundingClientRect();
      document.body.removeChild(measurer);

      if (!item.customWidth) {
        item.w = clamp((rect.width / canvasRect.width) * 100, 2, 92);
      }
      item.h = clamp((rect.height / canvasRect.height) * 100, 2, 88);
    } else {
      const targetMaxW = item.customWidth
        ? (item.w / 100) * canvasRect.width
        : canvasRect.width * 0.9;
      const { vbW, vbH } = getCurvedMetrics(item, targetMaxW);
      if (!item.customWidth) {
        item.w = clamp((vbW / canvasRect.width) * 100, 3, 94);
      }
      item.h = clamp((vbH / canvasRect.height) * 100, 2, 88);
    }

    item.x = clamp(item.x, -4, 96 - item.w * 0.4);
    item.y = clamp(item.y, -4, 96 - item.h * 0.4);
  }

  function buildTextNode(item, side = activeSide) {
    const box = document.createElement('div');
    const bgClass = item.bg && item.bg !== 'none' ? `text-bg-${item.bg}` : '';
    box.className = `text-box ${bgClass}`;
    box.style.borderRadius = (item.borderRadius ?? 6) + 'px';

    const curve = Number(item.curve || 0);

    if (curve === 0) {
      const span = document.createElement('div');
      span.className = 'straight-text';
      span.textContent = item.text || '';
      span.style.fontFamily = item.fontFamily || "'Caveat', cursive";
      span.style.fontSize = (item.fontSize || 24) + 'px';
      span.style.color = item.color || '#2d2620';
      span.style.fontWeight = item.bold ? '700' : '400';
      span.style.fontStyle = item.italic ? 'italic' : 'normal';
      box.appendChild(span);
    } else {
      // SVG Curved Text sized tightly to text content (supports multi-line wrap)
      const svgNS = 'http://www.w3.org/2000/svg';
      const canvasRect = getCanvasRect(side);
      const targetMaxW = item.customWidth
        ? (item.w / 100) * canvasRect.width
        : canvasRect.width * 0.9;
      const { vbW, vbH, lines, lineHeight, bend, startBaseY } = getCurvedMetrics(item, targetMaxW);
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'curved-text-svg');
      svg.setAttribute('viewBox', `0 0 ${vbW} ${vbH}`);
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

      const defs = document.createElementNS(svgNS, 'defs');
      svg.appendChild(defs);

      lines.forEach((lineText, idx) => {
        const lineBaseY = startBaseY + idx * lineHeight;
        const lineCtrlY = lineBaseY - bend;
        const pathId = `curve_${item.id}_${idx}`;

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('id', pathId);
        path.setAttribute('d', `M 14,${lineBaseY} Q ${vbW / 2},${lineCtrlY} ${vbW - 14},${lineBaseY}`);
        defs.appendChild(path);

        const textEl = document.createElementNS(svgNS, 'text');
        textEl.setAttribute('fill', item.color || '#2d2620');
        textEl.setAttribute('font-family', item.fontFamily || "'Caveat', cursive");
        textEl.setAttribute('font-size', String(item.fontSize || 24));
        textEl.setAttribute('font-weight', item.bold ? '700' : '400');
        textEl.setAttribute('font-style', item.italic ? 'italic' : 'normal');

        const textPath = document.createElementNS(svgNS, 'textPath');
        textPath.setAttribute('href', `#${pathId}`);
        textPath.setAttribute('startOffset', '50%');
        textPath.setAttribute('text-anchor', 'middle');
        textPath.textContent = lineText;

        textEl.appendChild(textPath);
        svg.appendChild(textEl);
      });

      box.appendChild(svg);
    }

    return box;
  }

  function getStickerFontSize(item, side) {
    const rect = getCanvasRect(side);
    const wPx = (item.w / 100) * rect.width;
    const hPx = (item.h / 100) * rect.height;
    return Math.round(clamp(Math.min(wPx, hPx) * 0.82, 10, 180));
  }

  function buildStickerNode(item, side = activeSide) {
    const box = document.createElement('div');
    box.className = 'sticker-box';
    box.textContent = item.emoji || '✨';
    box.style.fontSize = getStickerFontSize(item, side) + 'px';
    return box;
  }

  // Drag, Resize, Rotate Interactions
  function attachItemInteractions(el, side, id) {
    let lastTapTime = 0;
    el.addEventListener('pointerdown', (e) => {
      if (el.classList.contains('editing-inline')) {
        e.stopPropagation();
        return;
      }
      e.stopPropagation();
      setActiveSide(side);
      selectItem(side, id);

      const handleType = e.target.dataset.handle;
      const canvasEl = side === 'left' ? leftCanvas : rightCanvas;
      const canvasRect = canvasEl.getBoundingClientRect();
      const item = getSelectedItem();
      if (!item) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const orig = {
        x: item.x,
        y: item.y,
        w: item.w,
        h: item.h,
        rotation: item.rotation || 0,
        fontSize: item.fontSize || 24,
      };

      const itemRect = el.getBoundingClientRect();
      const centerX = itemRect.left + itemRect.width / 2;
      const centerY = itemRect.top + itemRect.height / 2;
      const startAngle = Math.atan2(startY - centerY, startX - centerX) * (180 / Math.PI);

      el.setPointerCapture(e.pointerId);

      function onMove(ev) {
        const dxPct = ((ev.clientX - startX) / canvasRect.width) * 100;
        const dyPct = ((ev.clientY - startY) / canvasRect.height) * 100;

        if (!handleType) {
          // Move (allow dragging across the center spine on desktop)
          document.body.classList.add('is-dragging-item');
          const minX = !isMobileSinglePage() && side === 'right' ? -115 : -10;
          const maxX = !isMobileSinglePage() && side === 'left' ? 195 : 92;
          item.x = clamp(orig.x + dxPct, minX, maxX);
          item.y = clamp(orig.y + dyPct, -10, 92);
          el.style.left = item.x + '%';
          el.style.top = item.y + '%';
        } else if (handleType === 'rotate') {
          const angle = Math.atan2(ev.clientY - centerY, ev.clientX - centerX) * (180 / Math.PI);
          let nextRot = Math.round(orig.rotation + (angle - startAngle));
          if (nextRot > 180) nextRot -= 360;
          if (nextRot < -180) nextRot += 360;
          item.rotation = nextRot;
          el.style.transform = `rotate(${nextRot}deg)`;
          rotateRange.value = nextRot;
          rotateVal.textContent = `${nextRot}°`;
        } else {
          // Corner Resize
          const minW = item.type === 'sticker' || item.type === 'text' ? 2 : 8;
          const minH = item.type === 'sticker' || item.type === 'text' ? 2 : 6;
          let nx = orig.x;
          let ny = orig.y;
          let nw = orig.w;
          let nh = orig.h;

          if (handleType.includes('e')) nw = clamp(orig.w + dxPct, minW, 98);
          if (handleType.includes('s')) nh = clamp(orig.h + dyPct, minH, 98);
          if (handleType.includes('w')) {
            const nextW = clamp(orig.w - dxPct, minW, 98);
            nx = orig.x + (orig.w - nextW);
            nw = nextW;
          }
          if (handleType.includes('n')) {
            const nextH = clamp(orig.h - dyPct, minH, 98);
            ny = orig.y + (orig.h - nextH);
            nh = nextH;
          }

          if (item.type === 'text') {
            const isSideHandle = handleType === 'e' || handleType === 'w';
            if (isSideHandle) {
              // Side pill handles: widen/narrow box and reflow text lines
              item.customWidth = true;
              item.x = nx;
              item.w = clamp(nw, 10, 96);
              fitTextItemBox(item, side);
            } else {
              // 4 Corner handles: scale font size + box proportionally
              const scaleW = nw / Math.max(orig.w, 1);
              const scaleH = nh / Math.max(orig.h, 1);
              const scale = (scaleW + scaleH) / 2;
              const nextFont = clamp(Math.round(orig.fontSize * scale), 6, 96);
              item.fontSize = nextFont;
              if (item.customWidth) {
                item.w = clamp(orig.w * (nextFont / Math.max(orig.fontSize, 1)), 2, 96);
              }
              fitTextItemBox(item, side);
              if (handleType.includes('w')) item.x = orig.x + (orig.w - item.w);
              if (handleType.includes('n')) item.y = orig.y + (orig.h - item.h);
              fontSizeRange.value = clamp(item.fontSize, 6, 72);
              fontSizeVal.textContent = item.fontSize + 'px';
            }
            el.style.left = item.x + '%';
            el.style.top = item.y + '%';
            el.style.width = item.w + '%';
            el.style.height = item.h + '%';
            const oldBox = el.querySelector('.text-box');
            if (oldBox) oldBox.replaceWith(buildTextNode(item, side));
          } else {
            item.x = nx;
            item.y = ny;
            item.w = nw;
            item.h = nh;
            el.style.left = nx + '%';
            el.style.top = ny + '%';
            el.style.width = nw + '%';
            el.style.height = nh + '%';
            if (item.type === 'sticker') {
              const sBox = el.querySelector('.sticker-box');
              if (sBox) sBox.style.fontSize = getStickerFontSize(item, side) + 'px';
            }
          }
        }
      }

      function onUp(ev) {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        document.body.classList.remove('is-dragging-item');

        const movedDist = Math.hypot((ev?.clientX ?? startX) - startX, (ev?.clientY ?? startY) - startY);
        if (!handleType && movedDist < 6 && item.type === 'text') {
          const now = Date.now();
          if (now - lastTapTime < 340) {
            lastTapTime = 0;
            startInlineTextEdit(el, side, item);
            return;
          }
          lastTapTime = now;
        }

        if (!handleType && !isMobileSinglePage()) {
          const otherSide = side === 'left' ? 'right' : 'left';
          const otherCanvas = otherSide === 'left' ? leftCanvas : rightCanvas;
          const otherRect = otherCanvas.getBoundingClientRect();
          const finalRect = el.getBoundingClientRect();
          const centerFinalX = finalRect.left + finalRect.width / 2;

          const crossedToRight = side === 'left' && centerFinalX >= otherRect.left;
          const crossedToLeft = side === 'right' && centerFinalX <= otherRect.right;

          if (crossedToRight || crossedToLeft) {
            const spread = currentSpread();
            spread[side].items = spread[side].items.filter((it) => it.id !== item.id);
            item.x = clamp(((finalRect.left - otherRect.left) / otherRect.width) * 100, -5, 92);
            item.y = clamp(((finalRect.top - otherRect.top) / otherRect.height) * 100, -5, 92);
            item.z = maxZ(spread[otherSide].items) + 1;
            spread[otherSide].items.push(item);
            selected = { side: otherSide, id: item.id };
            activeSide = otherSide;
            render();
            scheduleSave();
            return;
          }

          // Keep on current page within normal bounds
          item.x = clamp(item.x, -10, 92);
          el.style.left = item.x + '%';
        }

        scheduleSave();
      }

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
    });

  function startInlineTextEdit(el, side, item) {
    if (!item || item.type !== 'text' || el.classList.contains('editing-inline')) return;
    el.classList.add('editing-inline');

    const textBox = el.querySelector('.text-box');
    if (!textBox) return;

    const editor = document.createElement('textarea');
    editor.className = 'inline-text-editor';
    editor.value = item.text || '';
    const editorColor = item.color || '#2d2620';
    editor.style.fontFamily = item.fontFamily || "'Caveat', cursive";
    editor.style.fontSize = (item.fontSize || 24) + 'px';
    editor.style.color = editorColor;
    editor.style.webkitTextFillColor = editorColor;
    editor.style.caretColor = editorColor;
    editor.style.fontWeight = item.bold ? '700' : '400';
    editor.style.fontStyle = item.italic ? 'italic' : 'normal';

    textBox.innerHTML = '';
    textBox.appendChild(editor);

    editor.addEventListener('pointerdown', (e) => e.stopPropagation());
    editor.addEventListener('input', () => {
      item.text = editor.value;
      textContentInput.value = editor.value;
      fitTextItemBox(item, side);
      el.style.left = item.x + '%';
      el.style.top = item.y + '%';
      el.style.width = item.w + '%';
      el.style.height = item.h + '%';
    });

    function finishEdit() {
      if (!el.classList.contains('editing-inline')) return;
      el.classList.remove('editing-inline');
      item.text = editor.value;
      textContentInput.value = editor.value;
      fitTextItemBox(item, side);
      const container = side === 'left' ? leftCanvas : rightCanvas;
      renderCanvas(container, side, currentSpread()[side].items);
      scheduleSave();
    }

    editor.addEventListener('blur', finishEdit);
    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        editor.blur();
      }
    });

    editor.focus();
    editor.select();
  }

    el.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      const item = getSelectedItem();
      if (item && item.type === 'text') {
        startInlineTextEdit(el, side, item);
      }
    });
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function selectItem(side, id) {
    const changed = !selected || selected.side !== side || selected.id !== id;
    selected = { side, id };
    if (changed) {
      mobileInspectorOpen = false;
      document.querySelectorAll('.canvas-item.selected').forEach((n) => n.classList.remove('selected'));
      const target = document.querySelector(`.canvas-item[data-side="${side}"][data-id="${id}"]`);
      if (target) target.classList.add('selected');
      syncInspector();
    }
  }

  function deselectItem() {
    selected = null;
    mobileInspectorOpen = false;
    document.querySelectorAll('.canvas-item.selected').forEach((n) => n.classList.remove('selected'));
    syncInspector();
  }

  function syncInspector() {
    const item = getSelectedItem();
    if (!item || (isMobileSinglePage() && !mobileInspectorOpen)) {
      inspector.hidden = true;
      return;
    }

    inspector.hidden = false;
    textControls.hidden = item.type !== 'text';
    photoControls.hidden = item.type !== 'photo';

    if (item.type === 'text') {
      inspectorTitle.textContent = 'Properti Teks';
      textContentInput.value = item.text || '';
      fontFamilySelect.value = item.fontFamily || "'Caveat', cursive";
      textColorInput.value = item.color || '#2d2620';
      fontSizeRange.value = item.fontSize || 24;
      fontSizeVal.textContent = (item.fontSize || 24) + 'px';
      curveRange.value = item.curve || 0;
      curveVal.textContent = item.curve || 0;
      boldBtn.classList.toggle('active', Boolean(item.bold));
      italicBtn.classList.toggle('active', Boolean(item.italic));
      textBgSelect.value = item.bg || 'none';
      textRadiusSelect.value = String(item.borderRadius ?? 6);
    } else if (item.type === 'photo') {
      inspectorTitle.textContent = 'Properti Foto';
      photoFrameSelect.value = item.frame || 'polaroid';
      photoCaptionInput.value = item.caption || '';
    } else {
      inspectorTitle.textContent = 'Properti Stiker';
    }

    rotateRange.value = item.rotation || 0;
    rotateVal.textContent = (item.rotation || 0) + '°';
    opacityRange.value = item.opacity ?? 100;
    opacityVal.textContent = (item.opacity ?? 100) + '%';

    // Populate "Pindah ke Halaman" options
    movePageSelect.innerHTML = '';
    state.spreads.forEach((sp, spIdx) => {
      ['left', 'right'].forEach((sideKey) => {
        const pageNum = spIdx * 2 + (sideKey === 'left' ? 1 : 2);
        const opt = document.createElement('option');
        opt.value = `${spIdx}:${sideKey}`;
        opt.textContent = `Halaman ${pageNum} (${sideKey === 'left' ? 'Kiri' : 'Kanan'})`;
        movePageSelect.appendChild(opt);
      });
    });
    movePageSelect.value = `${state.currentSpreadIndex}:${selected.side}`;
  }

  function rerenderSelectedItem() {
    if (!selected) return;
    const spread = currentSpread();
    const page = spread[selected.side];
    const item = getSelectedItem();
    if (item && item.type === 'text') {
      fitTextItemBox(item, selected.side);
    }
    const container = selected.side === 'left' ? leftCanvas : rightCanvas;
    renderCanvas(container, selected.side, page.items);
    scheduleSave();
  }

  function maxZ(items) {
    return items.reduce((m, it) => Math.max(m, it.z || 1), 0);
  }

  // Add Items
  function addTextItem() {
    const spread = currentSpread();
    const page = spread[activeSide];
    const newItem = {
      id: uid(),
      type: 'text',
      x: 15 + Math.random() * 12,
      y: 18 + Math.random() * 18,
      w: 62,
      h: 22,
      rotation: 0,
      opacity: 100,
      z: maxZ(page.items) + 1,
      text: 'Tulis curhatanmu di sini...',
      fontFamily: "'Caveat', cursive",
      fontSize: 26,
      color: '#2d2620',
      curve: 0,
      bold: false,
      italic: false,
      bg: 'none',
    };
    fitTextItemBox(newItem, activeSide);
    page.items.push(newItem);
    mobileInspectorOpen = false;
    selected = { side: activeSide, id: newItem.id };
    render();
    scheduleSave();
    const targetEl = document.querySelector(`.canvas-item[data-side="${activeSide}"][data-id="${newItem.id}"]`);
    if (targetEl) {
      startInlineTextEdit(targetEl, activeSide, newItem);
    }
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const isPng = file.type === 'image/png';
          resolve(canvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.84));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function addPhotoFiles(files, targetSide = activeSide) {
    const spread = currentSpread();
    const page = spread[targetSide];

    for (const file of files) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const dataUrl = await compressImage(file);
        const newItem = {
          id: uid(),
          type: 'photo',
          x: 16 + Math.random() * 14,
          y: 16 + Math.random() * 18,
          w: 44,
          h: 38,
          rotation: Math.round((Math.random() - 0.5) * 8),
          opacity: 100,
          z: maxZ(page.items) + 1,
          src: dataUrl,
          frame: 'polaroid',
          caption: '',
        };
        page.items.push(newItem);
        selected = { side: targetSide, id: newItem.id };
      } catch (err) {
        console.error('Gagal memproses foto:', err);
      }
    }
    render();
    scheduleSave();
  }

  function addStickerItem(emoji) {
    const spread = currentSpread();
    const page = spread[activeSide];
    const newItem = {
      id: uid(),
      type: 'sticker',
      x: 35 + Math.random() * 15,
      y: 35 + Math.random() * 15,
      w: 16,
      h: 14,
      rotation: Math.round((Math.random() - 0.5) * 20),
      opacity: 100,
      z: maxZ(page.items) + 1,
      emoji,
    };
    fitTextItemBox(newItem, activeSide);
    page.items.push(newItem);
    selected = { side: activeSide, id: newItem.id };
    render();
    scheduleSave();
  }

  // Event Listeners
  bookTitleInput.addEventListener('input', () => {
    state.title = bookTitleInput.value;
    scheduleSave();
  });

  leftDateEl.addEventListener('input', () => {
    currentSpread().left.dateText = leftDateEl.textContent;
    scheduleSave();
  });

  rightDateEl.addEventListener('input', () => {
    currentSpread().right.dateText = rightDateEl.textContent;
    scheduleSave();
  });

  [leftPageEl, rightPageEl].forEach((pageEl) => {
    const side = pageEl.dataset.side;
    pageEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.canvas-item') || e.target.closest('.page-date')) return;
      setActiveSide(side);
      deselectItem();
    });

    // Drag & drop image files onto a page
    pageEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      pageEl.classList.add('drag-over');
      setActiveSide(side);
    });
    pageEl.addEventListener('dragleave', () => {
      pageEl.classList.remove('drag-over');
    });
    pageEl.addEventListener('drop', (e) => {
      e.preventDefault();
      pageEl.classList.remove('drag-over');
      if (e.dataTransfer?.files?.length) {
        setActiveSide(side);
        addPhotoFiles(e.dataTransfer.files, side);
      }
    });
  });

  let flipTimer = null;
  function clearFlipLeaf() {
    clearTimeout(flipTimer);
    if (pageFlipShadow) {
      pageFlipShadow.classList.remove('active', 'dragging', 'settling');
      pageFlipShadow.style.opacity = '';
    }
    if (!pageFlipLeaf) return;
    pageFlipLeaf.classList.remove('flip-next', 'flip-prev', 'dragging', 'settling');
    pageFlipLeaf.style.transform = '';
    pageFlipLeaf.style.left = '';
    pageFlipLeaf.style.transformOrigin = '';
  }

  if (pageFlipLeaf) {
    pageFlipLeaf.addEventListener('animationend', clearFlipLeaf);
    pageFlipLeaf.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'transform' && pageFlipLeaf.classList.contains('settling')) {
        clearFlipLeaf();
      }
    });
  }

  function triggerPageFlip(direction) {
    if (!pageFlipLeaf) return;
    clearFlipLeaf();
    void pageFlipLeaf.offsetWidth; // restart animation cleanly
    if (pageFlipShadow) pageFlipShadow.classList.add('active');
    pageFlipLeaf.classList.add(direction === 'prev' ? 'flip-prev' : 'flip-next');
    flipTimer = setTimeout(clearFlipLeaf, 660);
  }

  function turnPage(direction, skipAnimation = false) {
    const idx = state.currentSpreadIndex;
    const lastIdx = state.spreads.length - 1;

    if (isMobileSinglePage()) {
      if (direction === 'next') {
        if (activeSide === 'left') {
          deselectItem();
          if (!skipAnimation) triggerPageFlip('next');
          setActiveSide('right');
          return true;
        }
        if (idx < lastIdx) {
          state.currentSpreadIndex += 1;
          activeSide = 'left';
          deselectItem();
          render();
          if (!skipAnimation) triggerPageFlip('next');
          scheduleSave();
          return true;
        }
      } else {
        if (activeSide === 'right') {
          deselectItem();
          if (!skipAnimation) triggerPageFlip('prev');
          setActiveSide('left');
          return true;
        }
        if (idx > 0) {
          state.currentSpreadIndex -= 1;
          activeSide = 'right';
          deselectItem();
          render();
          if (!skipAnimation) triggerPageFlip('prev');
          scheduleSave();
          return true;
        }
      }
      return false;
    }

    if (direction === 'next' && idx < lastIdx) {
      state.currentSpreadIndex += 1;
      deselectItem();
      render();
      if (!skipAnimation) triggerPageFlip('next');
      scheduleSave();
      return true;
    } else if (direction === 'prev' && idx > 0) {
      state.currentSpreadIndex -= 1;
      deselectItem();
      render();
      if (!skipAnimation) triggerPageFlip('prev');
      scheduleSave();
      return true;
    }
    return false;
  }

  function attachEdgeDrag(btn, direction) {
    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled) return;
      e.stopPropagation();
      btn.setPointerCapture(e.pointerId);

      const spreadRect = bookSpreadEl.getBoundingClientRect();
      const pageWidth = isMobileSinglePage() ? spreadRect.width : spreadRect.width / 2;
      const maxAngle = 180;
      const startX = e.clientX;
      let progress = 0;
      let moved = false;

      clearFlipLeaf();
      pageFlipLeaf.classList.add('dragging');
      if (pageFlipShadow) {
        pageFlipShadow.classList.add('dragging');
        pageFlipShadow.style.opacity = '0';
      }
      pageFlipLeaf.style.left = isMobileSinglePage() ? '0' : direction === 'next' ? '50%' : '0';
      pageFlipLeaf.style.transformOrigin = direction === 'next' ? 'left center' : 'right center';
      pageFlipLeaf.style.transform = 'translateZ(0) rotateY(0deg)';

      function onMove(ev) {
        const dx = ev.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        const raw = direction === 'next' ? -dx : dx;
        progress = clamp(raw / Math.max(pageWidth * 0.85, 120), 0, 1);
        const angle = direction === 'next' ? -progress * maxAngle : progress * maxAngle;
        pageFlipLeaf.style.transform = `translateZ(0) rotateY(${angle}deg)`;
        if (pageFlipShadow) {
          pageFlipShadow.style.opacity = String(Math.sin(progress * Math.PI));
        }
      }

      function onEnd() {
        btn.removeEventListener('pointermove', onMove);
        btn.removeEventListener('pointerup', onEnd);
        btn.removeEventListener('pointercancel', onEnd);

        if (!moved) {
          clearFlipLeaf();
          if (!isMobileSinglePage()) {
            turnPage(direction);
          }
          return;
        }

        pageFlipLeaf.classList.remove('dragging');
        pageFlipLeaf.classList.add('settling');
        if (pageFlipShadow) {
          pageFlipShadow.classList.remove('dragging');
          pageFlipShadow.classList.add('settling');
        }

        if (progress >= 0.22 && turnPage(direction, true)) {
          const endAngle = direction === 'next' ? -maxAngle : maxAngle;
          requestAnimationFrame(() => {
            pageFlipLeaf.style.transform = `translateZ(0) rotateY(${endAngle}deg)`;
            if (pageFlipShadow) pageFlipShadow.style.opacity = '0';
          });
        } else {
          requestAnimationFrame(() => {
            pageFlipLeaf.style.transform = 'translateZ(0) rotateY(0deg)';
            if (pageFlipShadow) pageFlipShadow.style.opacity = '0';
          });
        }
        flipTimer = setTimeout(clearFlipLeaf, 400);
      }

      btn.addEventListener('pointermove', onMove);
      btn.addEventListener('pointerup', onEnd);
      btn.addEventListener('pointercancel', onEnd);
    });
  }

  attachEdgeDrag(edgeLeftBtn, 'prev');
  attachEdgeDrag(edgeRightBtn, 'next');

  // Horizontal swipe on mobile/touch to flip pages
  let touchStartX = null;
  let touchStartY = null;
  let touchIgnored = false;

  bookSpreadEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      if (drawState.active || e.target.closest('.canvas-item') || e.target.closest('.page-date') || e.target.closest('.page-edge-zone')) {
        touchIgnored = true;
        return;
      }
      touchIgnored = false;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  bookSpreadEl.addEventListener(
    'touchend',
    (e) => {
      if (touchIgnored || touchStartX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;

      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        turnPage(dx < 0 ? 'next' : 'prev');
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', syncEdgeButtons);

  [mobileLeftTab, mobileRightTab].forEach((tab) => {
    tab.addEventListener('click', () => {
      const side = tab.dataset.side;
      if (side === activeSide) return;
      if (selected && selected.side !== side) {
        deselectItem();
      }
      triggerPageFlip(side === 'right' ? 'next' : 'prev');
      setActiveSide(side);
    });
  });

  addTextBtn.addEventListener('click', addTextItem);
  addPhotoBtn.addEventListener('click', () => photoFileInput.click());
  photoFileInput.addEventListener('change', () => {
    if (photoFileInput.files.length) {
      addPhotoFiles(photoFileInput.files, activeSide);
      photoFileInput.value = '';
    }
  });

  // Popover Menus
  STICKERS.forEach((emoji) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sticker-choice';
    btn.textContent = emoji;
    btn.addEventListener('click', () => {
      addStickerItem(emoji);
      stickerMenu.hidden = true;
    });
    stickerGrid.appendChild(btn);
  });

  stickerMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    paperMenu.hidden = true;
    fileMenu.hidden = true;
    stickerMenu.hidden = !stickerMenu.hidden;
  });

  paperMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stickerMenu.hidden = true;
    fileMenu.hidden = true;
    paperMenu.hidden = !paperMenu.hidden;
  });

  fileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stickerMenu.hidden = true;
    paperMenu.hidden = true;
    fileMenu.hidden = !fileMenu.hidden;
  });

  document.querySelectorAll('#paperMenu .paper-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paper = btn.dataset.paper;
      if (state.paper === 'vintage' && !state.paperColor) {
        state.paperColor = '#f4ead5';
      }
      paperMenu.hidden = true;
      render();
      scheduleSave();
    });
  });

  document.querySelectorAll('#paperColorSwatches .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paperColor = btn.dataset.paperColor;
      render();
      scheduleSave();
    });
  });

  document.querySelectorAll('#coverColorSwatches .swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.coverColor = btn.dataset.coverColor;
      render();
      scheduleSave();
    });
  });

  function bytesToBase64Url(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(str) {
    const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + pad;
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function encodeStateToHash(bookState) {
    const json = JSON.stringify(bookState);
    const rawBytes = new TextEncoder().encode(json);
    if (typeof CompressionStream !== 'undefined') {
      try {
        const cs = new CompressionStream('gzip');
        const writer = cs.writable.getWriter();
        writer.write(rawBytes);
        writer.close();
        const compressed = new Uint8Array(await new Response(cs.readable).arrayBuffer());
        return 'g:' + bytesToBase64Url(compressed);
      } catch (e) {
        // fallback below
      }
    }
    return 'u:' + bytesToBase64Url(rawBytes);
  }

  async function decodeStateFromHash(hash) {
    if (!hash || !hash.startsWith('#story=')) return null;
    const payload = hash.slice(7);
    if (!payload) return null;

    let json = '';
    if (payload.startsWith('g:') && typeof DecompressionStream !== 'undefined') {
      const bytes = base64UrlToBytes(payload.slice(2));
      const ds = new DecompressionStream('gzip');
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const decompressed = await new Response(ds.readable).arrayBuffer();
      json = new TextDecoder().decode(decompressed);
    } else if (payload.startsWith('u:')) {
      const bytes = base64UrlToBytes(payload.slice(2));
      json = new TextDecoder().decode(bytes);
    } else {
      return null;
    }

    const parsed = JSON.parse(json);
    if (!parsed || !Array.isArray(parsed.spreads) || parsed.spreads.length === 0) return null;
    return {
      title: parsed.title || 'Buku Curhatku',
      paper: parsed.paper || 'lined',
      paperColor: parsed.paperColor || '',
      coverColor: parsed.coverColor || 'brown',
      currentSpreadIndex: clamp(parsed.currentSpreadIndex || 0, 0, parsed.spreads.length - 1),
      spreads: parsed.spreads,
    };
  }

  async function buildShareUrl() {
    const encoded = await encodeStateToHash(state);
    const base = window.location.origin + window.location.pathname;
    return `${base}#story=${encoded}`;
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        // fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  async function handleShare(allowNativeShare) {
    fileMenu.hidden = true;
    try {
      const shareUrl = await buildShareUrl();
      window.history.replaceState(null, '', '#story=' + shareUrl.split('#story=')[1]);
      const copied = await copyTextToClipboard(shareUrl);

      if (allowNativeShare && navigator.share && isMobileSinglePage()) {
        try {
          await navigator.share({
            title: state.title || 'Buku Curhatku',
            text: `Lihat catatan "${state.title || 'Buku Curhatku'}"`,
            url: shareUrl,
          });
          saveStatus.textContent = 'Link story dibagikan';
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
        }
      }

      if (copied) {
        const origText = copyShareLinkBtn.textContent;
        copyShareLinkBtn.textContent = 'Link tersalin!';
        saveStatus.textContent = 'Link story tersalin';
        setTimeout(() => {
          copyShareLinkBtn.textContent = origText;
        }, 2500);

        if (shareUrl.length > 32000) {
          alert(
            'Link berhasil disalin! Catatan ini berisi foto berukuran besar sehingga link-nya cukup panjang—jika terpotong di chat (WhatsApp), gunakan Simpan Backup (.json) atau Unduh PDF.'
          );
        }
      } else {
        window.prompt('Salin link story ini:', shareUrl);
      }
    } catch (err) {
      alert('Gagal membuat link story.');
    }
  }

  copyShareLinkBtn.addEventListener('click', () => handleShare(false));
  shareQuickBtn.addEventListener('click', () => handleShare(true));

  exportJsonBtn.addEventListener('click', () => {
    fileMenu.hidden = true;
    const safeName = (state.title || 'buku-curhat')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/gi, '-')
      .replace(/^-|-$/g, '') || 'buku-curhat';
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  importJsonBtn.addEventListener('click', () => {
    fileMenu.hidden = true;
    importJsonInput.click();
  });

  importJsonInput.addEventListener('change', () => {
    const file = importJsonInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || !Array.isArray(parsed.spreads) || parsed.spreads.length === 0) {
          alert('Format file backup tidak valid.');
          return;
        }
        state = {
          title: parsed.title || 'Buku Curhatku',
          paper: parsed.paper || 'lined',
          paperColor: parsed.paperColor || '',
          coverColor: parsed.coverColor || 'brown',
          currentSpreadIndex: clamp(parsed.currentSpreadIndex || 0, 0, parsed.spreads.length - 1),
          spreads: parsed.spreads,
        };
        deselectItem();
        render();
        scheduleSave();
      } catch (err) {
        alert('Gagal membaca file backup JSON.');
      }
    };
    reader.readAsText(file);
    importJsonInput.value = '';
  });

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  exportImageBtn.addEventListener('click', async () => {
    const origLabel = exportImageBtn.textContent;
    exportImageBtn.disabled = true;
    exportImageBtn.textContent = 'Menyiapkan gambar...';
    deselectItem();

    const targetSide = activeSide || 'left';
    const targetPageEl = targetSide === 'left' ? leftPageEl : rightPageEl;
    const pageNum = state.currentSpreadIndex * 2 + (targetSide === 'left' ? 1 : 2);
    const paperBg = state.paperColor || (state.paper === 'vintage' ? '#f4ead5' : '#fcf9f2');

    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      document.body.classList.add('pdf-exporting');
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      const canvas = await window.html2canvas(targetPageEl, {
        scale: 4,
        useCORS: true,
        backgroundColor: paperBg,
        logging: false,
      });

      const safeName =
        (state.title || 'buku-curhat')
          .toLowerCase()
          .replace(/[^a-z0-9-_]+/gi, '-')
          .replace(/^-|-$/g, '') || 'buku-curhat';

      const fileName = `${safeName}-hal-${pageNum}.png`;
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Blob gagal dibuat');

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.style.display = 'none';
      link.download = fileName;
      link.href = blobUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch (err) {
      alert('Gagal mengunduh gambar halaman.');
    } finally {
      document.body.classList.remove('pdf-exporting');
      fileMenu.hidden = true;
      exportImageBtn.disabled = false;
      exportImageBtn.textContent = origLabel;
    }
  });

  exportPdfBtn.addEventListener('click', async () => {
    const origLabel = exportPdfBtn.textContent;
    exportPdfBtn.disabled = true;
    exportPdfBtn.textContent = 'Menyiapkan PDF...';
    deselectItem();

    const origIdx = state.currentSpreadIndex;
    const origSide = activeSide;

    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const paperBg = state.paperColor || (state.paper === 'vintage' ? '#f4ead5' : '#fcf9f2');

      document.body.classList.add('pdf-exporting');
      let pdfPageCount = 0;

      for (let i = 0; i < state.spreads.length; i++) {
        state.currentSpreadIndex = i;
        render();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        for (const pageEl of [leftPageEl, rightPageEl]) {
          const canvas = await window.html2canvas(pageEl, {
            scale: 3,
            useCORS: true,
            backgroundColor: paperBg,
            logging: false,
          });

          const imgData = canvas.toDataURL('image/jpeg', 0.95);
          const margin = 6;
          const maxW = pageW - margin * 2;
          const maxH = pageH - margin * 2;
          const ratio = Math.min(maxW / canvas.width, maxH / canvas.height);
          const drawW = canvas.width * ratio;
          const drawH = canvas.height * ratio;
          const x = (pageW - drawW) / 2;
          const y = (pageH - drawH) / 2;

          if (pdfPageCount > 0) pdf.addPage('a4', 'portrait');
          pdf.addImage(imgData, 'JPEG', x, y, drawW, drawH);
          pdfPageCount += 1;
        }
      }

      const safeName =
        (state.title || 'buku-curhat')
          .toLowerCase()
          .replace(/[^a-z0-9-_]+/gi, '-')
          .replace(/^-|-$/g, '') || 'buku-curhat';

      pdf.save(`${safeName}.pdf`);
    } catch (err) {
      console.warn('Gagal unduh PDF langsung, membuka dialog cetak:', err);
      window.print();
    } finally {
      document.body.classList.remove('pdf-exporting');
      state.currentSpreadIndex = origIdx;
      activeSide = origSide;
      render();
      fileMenu.hidden = true;
      exportPdfBtn.disabled = false;
      exportPdfBtn.textContent = origLabel;
    }
  });

  printBookBtn.addEventListener('click', () => {
    fileMenu.hidden = true;
    deselectItem();
    window.print();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-wrap')) {
      stickerMenu.hidden = true;
      paperMenu.hidden = true;
      fileMenu.hidden = true;
    }
  });

  // Book Spread Navigation
  prevSpreadBtn.addEventListener('click', () => {
    if (state.currentSpreadIndex > 0) {
      state.currentSpreadIndex -= 1;
      deselectItem();
      render();
      triggerPageFlip('prev');
      scheduleSave();
    }
  });

  nextSpreadBtn.addEventListener('click', () => {
    if (state.currentSpreadIndex < state.spreads.length - 1) {
      state.currentSpreadIndex += 1;
      deselectItem();
      render();
      triggerPageFlip('next');
      scheduleSave();
    }
  });

  addSpreadBtn.addEventListener('click', () => {
    state.spreads.push(createEmptySpread());
    state.currentSpreadIndex = state.spreads.length - 1;
    deselectItem();
    render();
    triggerPageFlip('next');
    scheduleSave();
  });

  deleteSpreadBtn.addEventListener('click', () => {
    if (state.spreads.length <= 1) return;
    if (!confirm('Hapus lembar buku ini beserta isinya?')) return;
    state.spreads.splice(state.currentSpreadIndex, 1);
    if (state.currentSpreadIndex >= state.spreads.length) {
      state.currentSpreadIndex = state.spreads.length - 1;
    }
    deselectItem();
    render();
    scheduleSave();
  });

  // Inspector Listeners
  closeInspectorBtn.addEventListener('click', () => {
    if (isMobileSinglePage()) {
      mobileInspectorOpen = false;
      syncInspector();
    } else {
      deselectItem();
    }
  });

  movePageSelect.addEventListener('change', () => {
    const item = getSelectedItem();
    if (!item || !selected) return;
    const [targetIdxStr, targetSide] = movePageSelect.value.split(':');
    const targetIdx = Number(targetIdxStr);
    if (
      Number.isNaN(targetIdx) ||
      !state.spreads[targetIdx] ||
      (targetIdx === state.currentSpreadIndex && targetSide === selected.side)
    ) {
      return;
    }

    const oldPage = currentSpread()[selected.side];
    oldPage.items = oldPage.items.filter((it) => it.id !== item.id);

    const targetPage = state.spreads[targetIdx][targetSide];
    item.z = maxZ(targetPage.items) + 1;
    targetPage.items.push(item);

    const dir = targetIdx > state.currentSpreadIndex ? 'next' : targetIdx < state.currentSpreadIndex ? 'prev' : null;
    state.currentSpreadIndex = targetIdx;
    activeSide = targetSide;
    selected = { side: targetSide, id: item.id };
    render();
    if (dir) triggerPageFlip(dir);
    scheduleSave();
  });

  textContentInput.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.text = textContentInput.value;
    rerenderSelectedItem();
  });

  fontFamilySelect.addEventListener('change', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.fontFamily = fontFamilySelect.value;
    rerenderSelectedItem();
  });

  textColorInput.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.color = textColorInput.value;
    rerenderSelectedItem();
  });

  fontSizeRange.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.fontSize = Number(fontSizeRange.value);
    fontSizeVal.textContent = item.fontSize + 'px';
    rerenderSelectedItem();
  });

  curveRange.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.curve = Number(curveRange.value);
    curveVal.textContent = item.curve;
    rerenderSelectedItem();
  });

  document.querySelectorAll('.curve-presets .mini-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getSelectedItem();
      if (!item || item.type !== 'text') return;
      item.curve = Number(btn.dataset.curve);
      curveRange.value = item.curve;
      curveVal.textContent = item.curve;
      rerenderSelectedItem();
    });
  });

  boldBtn.addEventListener('click', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.bold = !item.bold;
    boldBtn.classList.toggle('active', item.bold);
    rerenderSelectedItem();
  });

  italicBtn.addEventListener('click', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.italic = !item.italic;
    italicBtn.classList.toggle('active', item.italic);
    rerenderSelectedItem();
  });

  textBgSelect.addEventListener('change', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.bg = textBgSelect.value;
    rerenderSelectedItem();
  });

  textRadiusSelect.addEventListener('change', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'text') return;
    item.borderRadius = Number(textRadiusSelect.value);
    rerenderSelectedItem();
  });

  photoFrameSelect.addEventListener('change', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'photo') return;
    item.frame = photoFrameSelect.value;
    rerenderSelectedItem();
  });

  photoCaptionInput.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item || item.type !== 'photo') return;
    item.caption = photoCaptionInput.value;
    rerenderSelectedItem();
  });

  rotateRange.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item) return;
    item.rotation = Number(rotateRange.value);
    rotateVal.textContent = item.rotation + '°';
    const node = document.querySelector(`.canvas-item[data-side="${selected.side}"][data-id="${selected.id}"]`);
    if (node) node.style.transform = `rotate(${item.rotation}deg)`;
    scheduleSave();
  });

  opacityRange.addEventListener('input', () => {
    const item = getSelectedItem();
    if (!item) return;
    item.opacity = Number(opacityRange.value);
    opacityVal.textContent = item.opacity + '%';
    const node = document.querySelector(`.canvas-item[data-side="${selected.side}"][data-id="${selected.id}"]`);
    if (node) node.style.opacity = item.opacity / 100;
    scheduleSave();
  });

  bringForwardBtn.addEventListener('click', () => {
    const item = getSelectedItem();
    if (!item) return;
    const page = currentSpread()[selected.side];
    item.z = maxZ(page.items) + 1;
    rerenderSelectedItem();
  });

  sendBackwardBtn.addEventListener('click', () => {
    const item = getSelectedItem();
    if (!item) return;
    item.z = Math.max(1, (item.z || 1) - 1);
    rerenderSelectedItem();
  });

  duplicateItemBtn.addEventListener('click', () => {
    const item = getSelectedItem();
    if (!item) return;
    const page = currentSpread()[selected.side];
    const copy = {
      ...JSON.parse(JSON.stringify(item)),
      id: uid(),
      x: clamp(item.x + 4, 0, 88),
      y: clamp(item.y + 4, 0, 88),
      z: maxZ(page.items) + 1,
    };
    page.items.push(copy);
    selected = { side: selected.side, id: copy.id };
    render();
    scheduleSave();
  });

  function deleteSelected() {
    if (!selected) return;
    const page = currentSpread()[selected.side];
    page.items = page.items.filter((it) => it.id !== selected.id);
    deselectItem();
    render();
    scheduleSave();
  }

  deleteItemBtn.addEventListener('click', deleteSelected);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;
    if (isEditing) return;

    if ((e.key === 'Delete' || e.key === 'Backspace') && selected) {
      e.preventDefault();
      deleteSelected();
    } else if (e.key === 'Escape' && selected) {
      deselectItem();
    }
  });

  function fitSpreadTextItems() {
    const spread = currentSpread();
    ['left', 'right'].forEach((side) => {
      spread[side].items.forEach((item) => {
        if (item.type === 'text') fitTextItemBox(item, side);
      });
    });
    render();
  }

  async function loadSharedStoryFromHash() {
    if (!window.location.hash.startsWith('#story=')) return false;
    try {
      const shared = await decodeStateFromHash(window.location.hash);
      if (shared) {
        state = shared;
        deselectItem();
        render();
        fitSpreadTextItems();
        saveStatus.textContent = 'Catatan dari link dibagikan';
        return true;
      }
    } catch (e) {
      console.warn('Gagal membuka link story:', e);
    }
    return false;
  }

  window.addEventListener('hashchange', loadSharedStoryFromHash);

  if (mobileNavCloseBtn && mobileNavOpenBtn) {
    mobileNavCloseBtn.addEventListener('click', () => {
      stickerMenu.hidden = true;
      paperMenu.hidden = true;
      fileMenu.hidden = true;
      document.body.classList.add('mobile-nav-collapsed');
    });

    mobileNavOpenBtn.addEventListener('click', () => {
      document.body.classList.remove('mobile-nav-collapsed');
    });
  }

  // Freehand Drawing / Doodling Engine
  function buildSmoothSvgPath(points) {
    if (!points || points.length === 0) return '';
    if (points.length === 1) {
      const [x, y] = points[0];
      return `M ${x} ${y} L ${x + 0.05} ${y + 0.05}`;
    }
    let d = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 1; i < points.length - 1; i++) {
      const midX = ((points[i][0] + points[i + 1][0]) / 2).toFixed(2);
      const midY = ((points[i][1] + points[i + 1][1]) / 2).toFixed(2);
      d += ` Q ${points[i][0]} ${points[i][1]} ${midX} ${midY}`;
    }
    const last = points[points.length - 1];
    d += ` L ${last[0]} ${last[1]}`;
    return d;
  }

  function renderDrawLayer(svgEl, strokes) {
    if (!svgEl) return;
    svgEl.innerHTML = '';
    const svgNS = 'http://www.w3.org/2000/svg';
    for (const s of strokes) {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', buildSmoothSvgPath(s.points));
      path.setAttribute('stroke', s.color || '#2b241e');
      path.setAttribute('stroke-width', String(s.width || 3.5));
      path.setAttribute('stroke-opacity', String(s.opacity ?? 1));
      path.dataset.strokeId = s.id;
      svgEl.appendChild(path);
    }
  }

  function setDrawMode(enabled) {
    drawState.active = enabled;
    document.body.classList.toggle('draw-mode-active', enabled);
    document.body.classList.toggle('draw-eraser', enabled && drawState.tool === 'eraser');
    drawModeBtn.classList.toggle('primary', enabled);
    drawToolbar.hidden = !enabled;
    if (enabled) {
      deselectItem();
      stickerMenu.hidden = true;
      paperMenu.hidden = true;
      fileMenu.hidden = true;
    }
  }

  drawModeBtn.addEventListener('click', () => setDrawMode(!drawState.active));
  drawDoneBtn.addEventListener('click', () => setDrawMode(false));

  document.querySelectorAll('[data-draw-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drawState.tool = btn.dataset.drawTool;
      document.querySelectorAll('[data-draw-tool]').forEach((b) => b.classList.toggle('active', b === btn));
      document.body.classList.toggle('draw-eraser', drawState.active && drawState.tool === 'eraser');
    });
  });

  document.querySelectorAll('#drawColorSwatches .draw-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      drawState.color = btn.dataset.color;
      drawColorInput.value = drawState.color;
      document.querySelectorAll('#drawColorSwatches .draw-swatch').forEach((b) => b.classList.toggle('active', b === btn));
      if (drawState.tool === 'eraser') {
        drawState.tool = 'pen';
        document.querySelectorAll('[data-draw-tool]').forEach((b) => b.classList.toggle('active', b.dataset.drawTool === 'pen'));
        document.body.classList.remove('draw-eraser');
      }
    });
  });

  drawColorInput.addEventListener('input', () => {
    drawState.color = drawColorInput.value;
    document.querySelectorAll('#drawColorSwatches .draw-swatch').forEach((b) => b.classList.remove('active'));
  });

  drawSizeRange.addEventListener('input', () => {
    drawState.size = Number(drawSizeRange.value);
  });

  drawUndoBtn.addEventListener('click', () => {
    const page = currentSpread()[activeSide];
    if (page.strokes && page.strokes.length > 0) {
      page.strokes.pop();
      renderDrawLayer(activeSide === 'left' ? leftDrawLayer : rightDrawLayer, page.strokes);
      scheduleSave();
    }
  });

  [leftDrawLayer, rightDrawLayer].forEach((svgEl) => {
    const side = svgEl.dataset.side;
    svgEl.addEventListener('pointerdown', (e) => {
      if (!drawState.active) return;
      e.stopPropagation();
      setActiveSide(side);
      svgEl.setPointerCapture(e.pointerId);

      const page = currentSpread()[side];
      if (!Array.isArray(page.strokes)) page.strokes = [];

      const rect = svgEl.getBoundingClientRect();
      const toPct = (ev) => [
        Number(clamp(((ev.clientX - rect.left) / rect.width) * 100, 0, 100).toFixed(2)),
        Number(clamp(((ev.clientY - rect.top) / rect.height) * 100, 0, 100).toFixed(2)),
      ];

      if (drawState.tool === 'eraser') {
        function eraseAt(ev) {
          const [ex, ey] = toPct(ev);
          const before = page.strokes.length;
          page.strokes = page.strokes.filter(
            (s) => !s.points.some(([px, py]) => Math.hypot(px - ex, py - ey) < 4.5)
          );
          if (page.strokes.length !== before) {
            renderDrawLayer(svgEl, page.strokes);
          }
        }
        eraseAt(e);
        function onEraseUp() {
          svgEl.removeEventListener('pointermove', eraseAt);
          svgEl.removeEventListener('pointerup', onEraseUp);
          svgEl.removeEventListener('pointercancel', onEraseUp);
          scheduleSave();
        }
        svgEl.addEventListener('pointermove', eraseAt);
        svgEl.addEventListener('pointerup', onEraseUp);
        svgEl.addEventListener('pointercancel', onEraseUp);
        return;
      }

      const isHighlighter = drawState.tool === 'highlighter';
      const stroke = {
        id: uid(),
        color: drawState.color,
        width: isHighlighter ? Math.max(drawState.size * 3.2, 12) : drawState.size,
        opacity: isHighlighter ? 0.35 : 1,
        points: [toPct(e)],
      };
      page.strokes.push(stroke);

      const svgNS = 'http://www.w3.org/2000/svg';
      const pathEl = document.createElementNS(svgNS, 'path');
      pathEl.setAttribute('stroke', stroke.color);
      pathEl.setAttribute('stroke-width', String(stroke.width));
      pathEl.setAttribute('stroke-opacity', String(stroke.opacity));
      pathEl.setAttribute('d', buildSmoothSvgPath(stroke.points));
      svgEl.appendChild(pathEl);

      function onDrawMove(ev) {
        const pt = toPct(ev);
        const last = stroke.points[stroke.points.length - 1];
        if (Math.hypot(pt[0] - last[0], pt[1] - last[1]) < 0.35) return;
        stroke.points.push(pt);
        pathEl.setAttribute('d', buildSmoothSvgPath(stroke.points));
      }

      function onDrawUp() {
        svgEl.removeEventListener('pointermove', onDrawMove);
        svgEl.removeEventListener('pointerup', onDrawUp);
        svgEl.removeEventListener('pointercancel', onDrawUp);
        scheduleSave();
      }

      svgEl.addEventListener('pointermove', onDrawMove);
      svgEl.addEventListener('pointerup', onDrawUp);
      svgEl.addEventListener('pointercancel', onDrawUp);
    });
  });

  // Initial Render
  render();
  if (document.fonts?.ready) {
    document.fonts.ready.then(fitSpreadTextItems);
  }
  loadSharedStoryFromHash();
})();
