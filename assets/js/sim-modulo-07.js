/**
 * ============================================================================
 * SIMULADORES INTERACTIVOS — MÓDULO 07: CIMENTACIONES SUPERFICIALES (NSR-10)
 * ============================================================================
 * Autor: Prof. Daniel Abudinen, I.C., M.Sc.
 * Simulador 7.1: Diseñador Completo de Zapatas Aisladas (Concéntricas y
 *                Excéntricas): presiones de contacto, punzonamiento a d/2,
 *                cortante unidireccional a d, flexión biaxial y aplastamiento.
 * Simulador 7.2: Diseñador de Zapata Medianera con Viga de Enlace (Strap Footing):
 *                equilibrio estático, reacción amplificada R1, diagramas V(x) y
 *                M(x) y dimensionamiento a flexión/cortante de la viga cantiléver.
 * ============================================================================
 */

const BAR_DATA_MOD07 = {
  '4': { diam: 12.7, area: 129 },
  '5': { diam: 15.9, area: 199 },
  '6': { diam: 19.1, area: 284 },
  '7': { diam: 22.2, area: 387 },
  '8': { diam: 25.4, area: 510 }
};

function getThemePaletteMod07() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    isDark,
    bgCanvas: isDark ? '#0B1120' : '#F8FAFC',
    gridLine: isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(148, 163, 184, 0.22)',
    concreteFill: isDark ? '#1E293B' : '#E2E8F0',
    concreteStroke: isDark ? '#94A3B8' : '#334155',
    colFill: isDark ? '#334155' : '#CBD5E1',
    colStroke: isDark ? '#F8FAFC' : '#0F172A',
    soilFill: isDark ? 'rgba(217, 119, 6, 0.15)' : 'rgba(217, 119, 6, 0.10)',
    soilStroke: isDark ? '#F59E0B' : '#D97706',
    punchStroke: isDark ? '#FB7185' : '#E11D48',
    shearBeamStroke: isDark ? '#38BDF8' : '#0284C7',
    rebarColor: isDark ? '#FBBF24' : '#D97706',
    beamFill: isDark ? '#0F172A' : '#E0E7FF',
    beamStroke: isDark ? '#818CF8' : '#4F46E5',
    textMain: isDark ? '#F1F5F9' : '#0F172A',
    textSub: isDark ? '#94A3B8' : '#475569',
    okColor: isDark ? '#34D399' : '#059669',
    dangerColor: isDark ? '#FB7185' : '#E11D48'
  };
}

function drawGridMod07(ctx, W, H, pal) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = pal.bgCanvas;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = pal.gridLine;
  ctx.lineWidth = 1;
  for (let x = 30; x < W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 30; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

/**
 * ============================================================================
 * SIMULADOR 7.1: ZAPATAS AISLADAS (CONCÉNTRICAS Y EXCÉNTRICAS)
 * ============================================================================
 */
function sim71ReadVal(field, fallback) {
  const numEl = document.getElementById(`sim71-${field}-num`);
  const sliderEl = document.getElementById(`sim71-${field}`);
  if (numEl && numEl.value !== '' && Number.isFinite(parseFloat(numEl.value))) {
    return parseFloat(numEl.value);
  }
  if (sliderEl && Number.isFinite(parseFloat(sliderEl.value))) {
    return parseFloat(sliderEl.value);
  }
  return fallback;
}

function syncSim71Input(field, source) {
  const sliderEl = document.getElementById(`sim71-${field}`);
  const numEl = document.getElementById(`sim71-${field}-num`);
  if (!sliderEl || !numEl) return;

  let val;
  if (source === 'slider') {
    val = parseFloat(sliderEl.value);
    if (!Number.isFinite(val)) return;
    numEl.value = (field === 'l' || field === 'b') ? val.toFixed(2) : val;
  } else {
    val = parseFloat(numEl.value);
    if (!Number.isFinite(val)) return;
    const sMin = parseFloat(sliderEl.min);
    const sMax = parseFloat(sliderEl.max);
    sliderEl.value = Math.min(sMax, Math.max(sMin, val));
  }

  // Si modo zapata cuadrada está activo y se modifica L, igualar B = L
  const sqCheck = document.getElementById('sim71-square');
  if (field === 'l' && sqCheck && sqCheck.checked) {
    const bSlider = document.getElementById('sim71-b');
    const bNum = document.getElementById('sim71-b-num');
    if (bNum) bNum.value = Number.isFinite(val) ? val.toFixed(2) : numEl.value;
    if (bSlider) {
      const bMin = parseFloat(bSlider.min);
      const bMax = parseFloat(bSlider.max);
      bSlider.value = Math.min(bMax, Math.max(bMin, val));
    }
  }

  updateSim71();
}

function toggleSim71Square(runUpdate = true) {
  const sqCheck = document.getElementById('sim71-square');
  const lbGrid = document.getElementById('sim71-lb-grid');
  const bWrap = document.getElementById('sim71-b-wrap');
  const lLabel = document.getElementById('sim71-l-label');
  if (!sqCheck || !lbGrid || !bWrap) return;

  const isSquare = sqCheck.checked;
  if (isSquare) {
    bWrap.style.display = 'none';
    lbGrid.style.gridTemplateColumns = '1fr';
    if (lLabel) lLabel.textContent = 'Lado L = B';
    const lVal = sim71ReadVal('l', 2.80);
    const bNum = document.getElementById('sim71-b-num');
    const bSlider = document.getElementById('sim71-b');
    if (bNum) bNum.value = lVal.toFixed(2);
    if (bSlider) {
      bSlider.value = Math.min(parseFloat(bSlider.max), Math.max(parseFloat(bSlider.min), lVal));
    }
  } else {
    bWrap.style.display = '';
    lbGrid.style.gridTemplateColumns = '1fr 1fr';
    if (lLabel) lLabel.textContent = 'Largo L (X)';
  }

  if (runUpdate) updateSim71();
}

function updateSim71() {
  const pdInput = document.getElementById('sim71-pd');
  if (!pdInput) return;

  const sqCheck = document.getElementById('sim71-square');
  const PD      = Math.max(0, sim71ReadVal('pd', 980));                               // kN
  const PL      = Math.max(0, sim71ReadVal('pl', 686));                               // kN
  const Mux     = Math.max(0, sim71ReadVal('mux', 0));                                // kN·m (alrededor del eje X)
  const Muy     = Math.max(0, sim71ReadVal('muy', 0));                                // kN·m (alrededor del eje Y)
  const qadm    = Math.max(10, sim71ReadVal('qadm', 245));                            // kPa (kN/m²)
  const Df      = parseFloat(document.getElementById('sim71-df').value) || 1.50;      // m
  const gammaS  = parseFloat(document.getElementById('sim71-gammas').value) || 17.0;  // kN/m³
  const L       = Math.max(0.40, sim71ReadVal('l', 2.80));                            // m (largo en X)
  const B       = (sqCheck && sqCheck.checked) ? L : Math.max(0.40, sim71ReadVal('b', 2.80)); // m (ancho en Y)
  const hCm     = Math.max(15, sim71ReadVal('h', 60));                                // cm
  const cxCm    = parseFloat(document.getElementById('sim71-cx').value) || 45;        // cm (lado col en X)
  const cyCm    = parseFloat(document.getElementById('sim71-cy').value) || 45;        // cm (lado col en Y)
  const fc      = parseFloat(document.getElementById('sim71-fc').value);              // MPa
  const barKey  = document.getElementById('sim71-bar').value;                         // '4', '5', '6', '7', '8'
  const fy      = 420.0;                                                              // MPa

  // Mantener etiquetas heredadas actualizadas si existieran
  const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setTxt('val-sim71-pd', `${PD.toFixed(0)} kN`);
  setTxt('val-sim71-pl', `${PL.toFixed(0)} kN`);
  setTxt('val-sim71-mux', `${Mux.toFixed(0)} kN·m`);
  setTxt('val-sim71-muy', `${Muy.toFixed(0)} kN·m`);
  setTxt('val-sim71-qadm', `${qadm.toFixed(0)} kPa`);
  setTxt('val-sim71-b', `${B.toFixed(2)} m`);
  setTxt('val-sim71-l', `${L.toFixed(2)} m`);
  setTxt('val-sim71-h', `${hCm.toFixed(0)} cm`);

  const hMm = hCm * 10.0;
  const cxMm = cxCm * 10.0;
  const cyMm = cyCm * 10.0;
  const recMm = 75.0; // Recubrimiento libre 7.5 cm (NSR-10 C.7.7.1 concreto contra el suelo)
  const dbMm = BAR_DATA_MOD07[barKey].diam;
  const abMm2 = BAR_DATA_MOD07[barKey].area;
  const dMm = hMm - recMm - dbMm; // Peralte efectivo promedio
  const dM = dMm / 1000.0;

  // 1. Presión neta admisible y dimensionamiento en servicio (incluye flexión biaxial)
  const Pserv = PD + PL;
  const qe = qadm - Df * gammaS; // kPa
  const Areq = qe > 0 ? Pserv / qe : 999.0;
  const Aprov = B * L;

  // 2. Cargas mayoradas, excentricidades y núcleo central romboidal (6ex/L + 6ey/B <= 1)
  const Pu = 1.2 * PD + 1.6 * PL;
  const ex = Pu > 0 ? Muy / Pu : 0; // Excentricidad en dirección L (eje X, causada por Muy)
  const ey = Pu > 0 ? Mux / Pu : 0; // Excentricidad en dirección B (eje Y, causada por Mux)
  const kernIndex = (6.0 * ex) / L + (6.0 * ey) / B;
  const inKern = kernIndex <= 1.0001;

  // Presiones de servicio máximas (estimando Ms proporcional a Mu/Pu)
  let qServMax = Pserv / Aprov;
  let qServMin = qServMax;
  if (inKern) {
    qServMax = (Pserv / Aprov) * (1.0 + kernIndex);
    qServMin = (Pserv / Aprov) * (1.0 - kernIndex);
  } else if (ey < 1e-6) {
    qServMax = (2.0 * Pserv) / (3.0 * B * Math.max(0.05, L / 2.0 - ex));
    qServMin = 0.0;
  } else if (ex < 1e-6) {
    qServMax = (2.0 * Pserv) / (3.0 * L * Math.max(0.05, B / 2.0 - ey));
    qServMin = 0.0;
  } else {
    const Leff = Math.max(0.20, L - 2.0 * ex);
    const Beff = Math.max(0.20, B - 2.0 * ey);
    qServMax = Math.max((Pserv / Aprov) * (1.0 + kernIndex), Pserv / (Leff * Beff));
    qServMin = 0.0;
  }

  // Presiones mayoradas en las 4 esquinas de la zapata (kN/m²)
  const qAvg = Pu / Aprov;
  const dqX = (6.0 * Muy) / (B * Math.pow(L, 2));
  const dqY = (6.0 * Mux) / (L * Math.pow(B, 2));
  const qu1 = qAvg + dqX + dqY; // Esquina +X, +Y (máxima)
  const qu2 = qAvg + dqX - dqY; // Esquina +X, -Y
  const qu3 = qAvg - dqX + dqY; // Esquina -X, +Y
  const qu4 = qAvg - dqX - dqY; // Esquina -X, -Y (mínima; < 0 indica despegue)
  let quMax = qu1;
  if (!inKern) {
    if (ey < 1e-6) {
      quMax = (2.0 * Pu) / (3.0 * B * Math.max(0.05, L / 2.0 - ex));
    } else if (ex < 1e-6) {
      quMax = (2.0 * Pu) / (3.0 * L * Math.max(0.05, B / 2.0 - ey));
    } else {
      const Leff = Math.max(0.20, L - 2.0 * ex);
      const Beff = Math.max(0.20, B - 2.0 * ey);
      quMax = Math.max(qu1, Pu / (Leff * Beff));
    }
  }
  const quMin = Math.max(0.0, qu4);

  // 3 y 4 y 5. Punzonamiento, Cortante 1D y Flexión (con integración exacta sin tracciones cuando !inKern)
  const isWallStrip = cxMm >= (L * 1000.0 - 5.0);
  const b1 = cxMm + dMm; // Lado perímetro crítico paralelo a X (L)
  const b2 = cyMm + dMm; // Lado perímetro crítico paralelo a Y (B)
  const b0Mm = isWallStrip ? 0 : (2.0 * b1 + 2.0 * b2);
  const punchArea = isWallStrip ? Aprov : ((b1 / 1000.0) * (b2 / 1000.0));
  const lvX = Math.max(0.0, (L - cxMm / 1000.0) / 2.0);
  const xCritX = Math.max(0.0, lvX - dM);
  const lvY = Math.max(0.0, (B - cyMm / 1000.0) / 2.0);
  const xCritY = Math.max(0.0, lvY - dM);

  let Vu1 = 0.0;
  let Vu2x = 0.0;
  let Vu2y = 0.0;
  let MuFlexX = 0.0;
  let MuFlexY = 0.0;

  if (inKern) {
    Vu1 = isWallStrip ? 0.0 : qAvg * Math.max(0.0, Aprov - punchArea); // kN
    const qXEdge = qAvg + dqX;
    const qXFace = qAvg + dqX * ((cxMm / 1000.0) / L);
    const qXD    = qAvg + dqX * ((cxMm / 1000.0 + 2.0 * dM) / L);
    Vu2x = B * 0.5 * (qXEdge + qXD) * xCritX;

    const qYEdge = qAvg + dqY;
    const qYFace = qAvg + dqY * ((cyMm / 1000.0) / B);
    const qYD    = qAvg + dqY * ((cyMm / 1000.0 + 2.0 * dM) / B);
    Vu2y = L * 0.5 * (qYEdge + qYD) * xCritY;

    MuFlexX = B * (qXFace * Math.pow(lvX, 2) / 2.0 + (qXEdge - qXFace) * Math.pow(lvX, 2) / 3.0);
    MuFlexY = L * (qYFace * Math.pow(lvY, 2) / 2.0 + (qYEdge - qYFace) * Math.pow(lvY, 2) / 3.0);
  } else {
    // Integración 2D sin tracciones (despegue parcial): malla 44x44 sobre [-L/2, L/2] x [-B/2, B/2]
    const nG = 44;
    const dx = L / nG;
    const dy = B / nG;
    const dA = dx * dy;
    // Evaluador de presión normalizada por equilibrio sum(q * dA) = Pu y relación lineal en zona comprimida
    const cells = [];
    let sumRaw = 0.0;
    const useUniX = ey < 1e-6;
    const useUniY = ex < 1e-6;
    const LprimeX = 3.0 * Math.max(0.05, L / 2.0 - ex);
    const BprimeY = 3.0 * Math.max(0.05, B / 2.0 - ey);

    for (let ix = 0; ix < nG; ix++) {
      const x = -L / 2.0 + (ix + 0.5) * dx;
      for (let iy = 0; iy < nG; iy++) {
        const y = -B / 2.0 + (iy + 0.5) * dy;
        let qRaw = 0.0;
        if (useUniX) {
          const distFromMax = L / 2.0 - x;
          qRaw = distFromMax <= LprimeX ? Math.max(0.0, 1.0 - distFromMax / LprimeX) : 0.0;
        } else if (useUniY) {
          const distFromMax = B / 2.0 - y;
          qRaw = distFromMax <= BprimeY ? Math.max(0.0, 1.0 - distFromMax / BprimeY) : 0.0;
        } else {
          // Aproximación lineal truncada biaxial con inclinación proporcional a dqX, dqY
          const fX = dqX * ((2.0 * x) / L);
          const fY = dqY * ((2.0 * y) / B);
          const offset = Math.max(0.0, (dqX + dqY - qAvg) * 0.45);
          qRaw = Math.max(0.0, qAvg + fX + fY - offset);
        }
        if (qRaw > 0) {
          sumRaw += qRaw * dA;
          cells.push({ x, y, qRaw });
        }
      }
    }
    const scaleQ = sumRaw > 1e-6 ? Pu / sumRaw : 0.0;
    const halfPunchX = (b1 / 1000.0) / 2.0;
    const halfPunchY = (b2 / 1000.0) / 2.0;
    const halfColX = (cxMm / 1000.0) / 2.0;
    const halfColY = (cyMm / 1000.0) / 2.0;

    cells.forEach((cCell) => {
      const qVal = cCell.qRaw * scaleQ;
      const dF = qVal * dA;
      if (!isWallStrip && (Math.abs(cCell.x) > halfPunchX || Math.abs(cCell.y) > halfPunchY)) {
        Vu1 += dF;
      }
      if (cCell.x >= halfColX + dM) Vu2x += dF;
      if (cCell.y >= halfColY + dM) Vu2y += dF;
      if (cCell.x >= halfColX) MuFlexX += dF * (cCell.x - halfColX);
      if (cCell.y >= halfColY) MuFlexY += dF * (cCell.y - halfColY);
    });
  }

  const betaC = Math.max(cxMm, cyMm) / Math.min(cxMm, cyMm);
  const alphaS = 40.0; // Columna interior
  const vc1 = 0.17 * (1.0 + 2.0 / betaC) * Math.sqrt(fc);
  const vc2 = b0Mm > 0 ? (0.083 * ((alphaS * dMm) / b0Mm + 2.0) * Math.sqrt(fc)) : 0.33 * Math.sqrt(fc);
  const vc3 = 0.33 * Math.sqrt(fc);
  const vc = Math.min(vc1, vc2, vc3); // MPa
  const phiVcStress = 0.75 * vc; // MPa
  const phiVc1 = isWallStrip ? 99999.0 : (phiVcStress * b0Mm * dMm) / 1000.0; // kN

  // Transferencia de momento no balanceado en punzonamiento (C.11.11.7)
  const vuDir = isWallStrip ? 0.0 : (Vu1 * 1000.0) / (b0Mm * dMm); // MPa
  const gammaVy = 1.0 - 1.0 / (1.0 + (2.0 / 3.0) * Math.sqrt(b1 / b2));
  const gammaVx = 1.0 - 1.0 / (1.0 + (2.0 / 3.0) * Math.sqrt(b2 / b1));
  const Jcy = (dMm * Math.pow(b1, 3)) / 6.0 + (b1 * Math.pow(dMm, 3)) / 6.0 + (dMm * b2 * Math.pow(b1, 2)) / 2.0;
  const Jcx = (dMm * Math.pow(b2, 3)) / 6.0 + (b2 * Math.pow(dMm, 3)) / 6.0 + (dMm * b1 * Math.pow(b2, 2)) / 2.0;
  const vuMomY = isWallStrip ? 0.0 : (gammaVy * (Muy * 1e6) * (b1 / 2.0)) / Jcy;
  const vuMomX = isWallStrip ? 0.0 : (gammaVx * (Mux * 1e6) * (b2 / 2.0)) / Jcx;
  const vuMax = vuDir + vuMomY + vuMomX; // MPa
  const punchOk = isWallStrip || vuMax <= phiVcStress;

  const phiVc2x = (0.75 * 0.17 * Math.sqrt(fc) * (B * 1000.0) * dMm) / 1000.0;
  const phiVc2y = (0.75 * 0.17 * Math.sqrt(fc) * (L * 1000.0) * dMm) / 1000.0;

  const phiFlex = 0.90;
  const calcAsFlex = (MuKNm, widthM) => {
    if (MuKNm <= 0) return 0;
    const Rn = (MuKNm * 1e6) / (phiFlex * (widthM * 1000.0) * Math.pow(dMm, 2));
    const disc = 1.0 - (2.0 * Rn) / (0.85 * fc);
    if (disc <= 0) return NaN;
    const rho = ((0.85 * fc) / fy) * (1.0 - Math.sqrt(disc));
    return rho * (widthM * 1000.0) * dMm;
  };

  const AsReqX = calcAsFlex(MuFlexX, B);
  const AsReqY = calcAsFlex(MuFlexY, L);
  const AsMinX = 0.0018 * (B * 1000.0) * hMm;
  const AsMinY = 0.0018 * (L * 1000.0) * hMm;

  const AsGovX = Math.max(AsReqX || 0, AsMinX);
  const AsGovY = Math.max(AsReqY || 0, AsMinY);

  const numBarsX = Math.max(3, Math.ceil(AsGovX / abMm2));
  const numBarsY = Math.max(3, Math.ceil(AsGovY / abMm2));
  const sBarsX = ((B * 1000.0 - 2.0 * recMm - dbMm) / (numBarsX - 1));
  const sBarsY = ((L * 1000.0 - 2.0 * recMm - dbMm) / (numBarsY - 1));

  // Banda central gamma_s en zapatas rectangulares (NSR-10 C.15.4.4.2)
  const betaRect = Math.max(L, B) / Math.min(L, B);
  const gammaBand = 2.0 / (betaRect + 1.0);
  const isRect = !isWallStrip && betaRect > 1.01;
  const bandInfoY = (isRect && L > B) ? ` | γs=${(gammaBand * 100).toFixed(0)}% (${Math.ceil(gammaBand * numBarsY)} en banda B)` : '';
  const bandInfoX = (isRect && B > L) ? ` | γs=${(gammaBand * 100).toFixed(0)}% (${Math.ceil(gammaBand * numBarsX)} en banda L)` : '';

  // 6. Aplastamiento en la base, Anclaje de Espigos y Criterio de Pedestal (NSR-10 C.15.8 / C.12.3)
  const A1 = (cxMm * cyMm);
  const A2 = Math.min((B * 1000.0) * (L * 1000.0), Math.pow(Math.min(cxMm + 4.0 * hMm, B * 1000.0), 2));
  const factorAplast = Math.min(2.0, Math.sqrt(A2 / A1));
  const phiPnAplast = (0.65 * 0.85 * fc * A1 * factorAplast) / 1000.0; // kN
  const aplastOk = phiPnAplast >= Pu;

  // Longitud de desarrollo a compresión de referencia (espigo No. 7, db = 22.2 mm)
  const dbRefCol = 22.2;
  const ldcMm = Math.max((0.24 * fy * dbRefCol) / Math.sqrt(fc), 0.043 * fy * dbRefCol, 200.0);
  const anchorageOk = isWallStrip || dMm >= ldcMm;
  const hasUplift = !inKern || qu4 < -0.01;
  const isThick = hCm >= 70;
  const needTopSteel = hasUplift || isThick;

  // Actualizar métricas en el DOM
  document.getElementById('res71-area').textContent =
    `A_prov = ${Aprov.toFixed(2)} m² (A_req = ${Areq.toFixed(2)} m²) | qs,máx = ${qServMax.toFixed(1)} ${qServMax <= qe ? '≤' : '>'} qe = ${qe.toFixed(0)} kPa`;
  document.getElementById('res71-press').textContent =
    (Mux > 0 || Muy > 0)
      ? `q1=${quMax.toFixed(1)} | q2=${qu2.toFixed(1)} | q3=${qu3.toFixed(1)} | q4=${quMin.toFixed(1)} kPa | 6ex/L+6ey/B=${kernIndex.toFixed(2)} ${inKern ? '≤1 ✓' : '>1 ⚠️'}`
      : `qu = ${qAvg.toFixed(1)} kPa (Uniforme concéntrica, e = 0)`;
  document.getElementById('res71-punch').textContent = isWallStrip
    ? 'N/A (Cimiento corrido 1D — solo cortante unidireccional)'
    : ((Mux > 0 || Muy > 0)
        ? `vu,máx = ${vuMax.toFixed(3)} MPa (dir=${vuDir.toFixed(2)}+M=${(vuMomX + vuMomY).toFixed(2)}) ${punchOk ? '≤' : '>'} φvc = ${phiVcStress.toFixed(3)} MPa`
        : `Vu = ${Vu1.toFixed(1)} kN | φVc = ${phiVc1.toFixed(1)} kN (d = ${dMm.toFixed(1)} mm, b0 = ${b0Mm.toFixed(0)} mm)`);
  document.getElementById('res71-shearx').textContent =
    `VuX = ${Vu2x.toFixed(1)} kN | φVcX = ${phiVc2x.toFixed(1)} kN (voladizo = ${lvX.toFixed(2)} m)`;
  document.getElementById('res71-sheary').textContent =
    `VuY = ${Vu2y.toFixed(1)} kN | φVcY = ${phiVc2y.toFixed(1)} kN (voladizo = ${lvY.toFixed(2)} m)`;
  document.getElementById('res71-mux').textContent = lvX <= 0.01
    ? `As,long (temp. 0.0018) = ${AsMinX.toFixed(0)} mm² → ${numBarsX} No.${barKey}`
    : `MuX = ${MuFlexX.toFixed(1)} kN·m → ${numBarsX} No.${barKey} @ ${(sBarsX / 10.0).toFixed(0)} cm${bandInfoX}`;
  document.getElementById('res71-muy').textContent =
    `MuY = ${MuFlexY.toFixed(1)} kN·m → ${numBarsY} No.${barKey} @ ${(sBarsY / 10.0).toFixed(0)} cm${bandInfoY}`;
  document.getElementById('res71-aplast').textContent =
    `φPn = ${phiPnAplast.toFixed(0)} kN ${aplastOk ? '≥' : '<'} Pu = ${Pu.toFixed(0)} kN (√(A2/A1) = ${factorAplast.toFixed(2)})`;

  const topSteelEl = document.getElementById('res71-topsteel');
  if (topSteelEl) {
    if (hasUplift) {
      topSteelEl.textContent = `⚠️ REQUIERE PARRILLA SUPERIOR (Despegue q4 < 0; controlar tracción superior)`;
    } else if (isThick) {
      topSteelEl.textContent = `ℹ️ RECOMENDADA DOBLE PARRILLA (h = ${hCm.toFixed(0)} cm ≥ 70 cm: control térmico/retracción)`;
    } else {
      topSteelEl.textContent = `✅ SOLO PARRILLA INFERIOR (Sin despegue q4 = ${quMin.toFixed(0)} kPa > 0 y h < 70 cm)`;
    }
  }

  const pedestalEl = document.getElementById('res71-pedestal');
  if (pedestalEl) {
    if (isWallStrip) {
      pedestalEl.textContent = `N/A (Cimiento corrido bajo muro estructural)`;
    } else {
      const reasons = [];
      if (!aplastOk) reasons.push('Aplastamiento Pu > φPn');
      if (!punchOk) reasons.push('Punzonamiento excedido');
      if (!anchorageOk) reasons.push(`d=${dMm.toFixed(0)}mm < ldc=${ldcMm.toFixed(0)}mm`);
      if (reasons.length > 0) {
        pedestalEl.textContent = `⚠️ EVALUAR PEDESTAL: ${reasons.join(' + ')}`;
      } else if (Df >= 2.20) {
        pedestalEl.textContent = `ℹ️ PEDESTAL OPCIONAL (Df = ${Df.toFixed(2)} m ≥ 2.20 m; col. cumple aplast., punz. y ldc=${ldcMm.toFixed(0)} mm)`;
      } else {
        pedestalEl.textContent = `✅ NO REQUIERE PEDESTAL (Col. cumple aplast., punz. y d ≥ ldc = ${ldcMm.toFixed(0)} mm)`;
      }
    }
  }

  // Tacómetro Dinámico de Utilización Geotécnica y Cortante Bidireccional
  const dcrSoil  = (Aprov > 0 && qe > 0) ? Math.max(Areq / Aprov, qServMax / qe) : 1.5;
  const dcrPunch = isWallStrip ? 0.0 : (phiVcStress > 0 ? vuMax / phiVcStress : 1.5);
  const dcrBeamX = phiVc2x > 0 ? Vu2x / phiVc2x : 0;
  const dcrBeamY = phiVc2y > 0 ? Vu2y / phiVc2y : 0;
  const dcrBeam  = Math.max(dcrBeamX, dcrBeamY);
  updateSim71Tachometer(dcrSoil, dcrPunch, dcrBeam, inKern, aplastOk, isWallStrip);

  // Estado global
  const statusEl = document.getElementById('res71-status');
  if (dcrSoil > 1.0) {
    statusEl.className = 'status-badge status-danger';
    statusEl.innerHTML = `❌ PRESIÓN ADMISIBLE EXCEDIDA: qs,máx = ${qServMax.toFixed(1)} kPa > qe = ${qe.toFixed(0)} kPa (A_prov = ${Aprov.toFixed(2)} m², A_req = ${Areq.toFixed(2)} m²). Aumente L o B.`;
  } else if (!punchOk) {
    statusEl.className = 'status-badge status-danger';
    statusEl.innerHTML = `❌ FALLA POR PUNZONAMIENTO BIAXIAL: vu,máx = ${vuMax.toFixed(2)} MPa > φvc = ${phiVcStress.toFixed(2)} MPa (C.11.11.7). Aumente h o coloque pedestal.`;
  } else if (Vu2x > phiVc2x || Vu2y > phiVc2y) {
    statusEl.className = 'status-badge status-danger';
    statusEl.innerHTML = `❌ CORTANTE COMO VIGA EXCEDIDO: Vu > φVc en los voladizos. Aumente el espesor h de la zapata.`;
  } else if (!aplastOk) {
    statusEl.className = 'status-badge status-warn';
    statusEl.innerHTML = `⚠️ APLASTAMIENTO EXCEDIDO: φPn = ${phiPnAplast.toFixed(0)} kN < Pu. Suministre espigos adicionales o amplíe con pedestal (NSR-10 C.15.8).`;
  } else if (!inKern) {
    statusEl.className = 'status-badge status-warn';
    statusEl.innerHTML = `⚠️ EXCENTRICIDAD FUERA DEL NÚCLEO ROMBOIDAL (6ex/L + 6ey/B = ${kernIndex.toFixed(2)} > 1.0): Existe despegue parcial — requiere parrilla superior.`;
  } else {
    statusEl.className = 'status-badge status-ok';
    statusEl.innerHTML = `✅ ZAPATA CUMPLE (NSR-10): Servicio biaxial, punzonamiento C.11.11.7, cortante 1D X/Y, flexión y anclaje verificados.`;
  }

  drawSim71Canvas({
    B, L, hMm, cxMm, cyMm, dMm, lvX, lvY,
    numBarsX, numBarsY, barKey, quMax, quMin, qu1, qu2, qu3, qu4,
    Mux, Muy, needTopSteel, isWallStrip,
    b0Mm, Vu1, phiVc1, Vu2x, phiVc2x, inKern
  });
}

function drawSim71Canvas(st) {
  const canvas = document.getElementById('canvas-sim71');
  if (!canvas) return;
  const _hidpi = typeof window.setupHiDPICanvas === 'function' ? window.setupHiDPICanvas(canvas) : null;
  const ctx = _hidpi ? _hidpi.ctx : canvas.getContext('2d');
  const W = _hidpi ? _hidpi.width : canvas.width;
  const H = _hidpi ? _hidpi.height : canvas.height;
  const pal = getThemePaletteMod07();
  drawGridMod07(ctx, W, H, pal);

  // ---------------- Panel Izquierdo: Vista en Planta ----------------
  ctx.fillStyle = pal.textMain;
  ctx.font = 'bold 13px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('PLANTA DE LA ZAPATA Y SECCIONES CRÍTICAS (d/2 y d)', 24, 26);

  const maxFootDim = Math.max(st.L, st.B);
  const sc = 260 / maxFootDim;
  const drawW = st.L * sc; // Dirección X (L)
  const drawH = st.B * sc; // Dirección Y (B)
  const fX0 = 40 + (280 - drawW) / 2;
  const fY0 = 60 + (280 - drawH) / 2;

  // Losa de la zapata
  ctx.fillStyle = pal.concreteFill;
  ctx.strokeStyle = pal.concreteStroke;
  ctx.lineWidth = 2.0;
  ctx.fillRect(fX0, fY0, drawW, drawH);
  ctx.strokeRect(fX0, fY0, drawW, drawH);

  // Columna central
  const colW = (st.cxMm / 1000.0) * sc;
  const colH = (st.cyMm / 1000.0) * sc;
  const colX = fX0 + drawW / 2.0 - colW / 2.0;
  const colY = fY0 + drawH / 2.0 - colH / 2.0;

  ctx.fillStyle = pal.colFill;
  ctx.strokeStyle = pal.colStroke;
  ctx.lineWidth = 1.6;
  ctx.fillRect(colX, colY, colW, colH);
  ctx.strokeRect(colX, colY, colW, colH);

  // Perímetro crítico de punzonamiento a d/2
  const punchW = ((st.cxMm + st.dMm) / 1000.0) * sc;
  const punchH = ((st.cyMm + st.dMm) / 1000.0) * sc;
  const punchX = fX0 + drawW / 2.0 - punchW / 2.0;
  const punchY = fY0 + drawH / 2.0 - punchH / 2.0;

  ctx.strokeStyle = pal.punchStroke;
  ctx.lineWidth = 2.0;
  ctx.setLineDash([4, 4]);
  ctx.strokeRect(punchX, punchY, punchW, punchH);
  ctx.setLineDash([]);

  // Secciones críticas de cortante como viga a distancia d (en X e Y)
  const shearLineX1 = colX - (st.dMm / 1000.0) * sc;
  const shearLineX2 = colX + colW + (st.dMm / 1000.0) * sc;
  const shearLineY1 = colY - (st.dMm / 1000.0) * sc;
  const shearLineY2 = colY + colH + (st.dMm / 1000.0) * sc;
  ctx.strokeStyle = pal.shearBeamStroke;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([6, 3]);
  if (shearLineX1 > fX0) {
    ctx.beginPath(); ctx.moveTo(shearLineX1, fY0); ctx.lineTo(shearLineX1, fY0 + drawH); ctx.stroke();
  }
  if (shearLineX2 < fX0 + drawW) {
    ctx.beginPath(); ctx.moveTo(shearLineX2, fY0); ctx.lineTo(shearLineX2, fY0 + drawH); ctx.stroke();
  }
  if (shearLineY1 > fY0) {
    ctx.beginPath(); ctx.moveTo(fX0, shearLineY1); ctx.lineTo(fX0 + drawW, shearLineY1); ctx.stroke();
  }
  if (shearLineY2 < fY0 + drawH) {
    ctx.beginPath(); ctx.moveTo(fX0, shearLineY2); ctx.lineTo(fX0 + drawW, shearLineY2); ctx.stroke();
  }
  ctx.setLineDash([]);

  // Presiones en las 4 esquinas cuando hay momento uniaxial o biaxial
  if (st.Mux > 0 || st.Muy > 0) {
    ctx.fillStyle = pal.soilStroke;
    ctx.font = 'bold 9.5px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`q3=${Math.max(0, st.qu3).toFixed(0)}`, fX0 + 4, fY0 - 6);
    ctx.fillText(`q4=${Math.max(0, st.qu4).toFixed(0)}`, fX0 + 4, fY0 + drawH + 12);
    ctx.textAlign = 'right';
    ctx.fillText(`q1=${st.quMax.toFixed(0)}`, fX0 + drawW - 4, fY0 - 6);
    ctx.fillText(`q2=${Math.max(0, st.qu2).toFixed(0)}`, fX0 + drawW - 4, fY0 + drawH + 12);
  }

  // Barras de refuerzo (parrilla inferior)
  ctx.strokeStyle = pal.rebarColor;
  ctx.lineWidth = 1.2;
  // Barras longitudinales en X
  for (let i = 1; i <= st.numBarsX; i++) {
    const yB = fY0 + (i * drawH) / (st.numBarsX + 1);
    ctx.beginPath(); ctx.moveTo(fX0 + 10, yB); ctx.lineTo(fX0 + drawW - 10, yB); ctx.stroke();
  }
  // Barras transversales en Y
  for (let i = 1; i <= st.numBarsY; i++) {
    const xB = fX0 + (i * drawW) / (st.numBarsY + 1);
    ctx.beginPath(); ctx.moveTo(xB, fY0 + 10); ctx.lineTo(xB, fY0 + drawH - 10); ctx.stroke();
  }

  // Cotas y leyendas
  ctx.fillStyle = pal.textSub;
  ctx.font = '11px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`L = ${st.L.toFixed(2)} m`, fX0 + drawW / 2.0, fY0 + drawH + 24);
  ctx.save();
  ctx.translate(fX0 - 18, fY0 + drawH / 2.0);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(`B = ${st.B.toFixed(2)} m`, 0, 0);
  ctx.restore();

  // ---------------- Panel Derecho: Perfil y Presión de Contacto ----------------
  const pX0 = 470, pX1 = 860;
  const pW = pX1 - pX0;
  ctx.fillStyle = pal.textMain;
  ctx.font = 'bold 13px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('PERFIL ESTRUCTURAL Y DISTRIBUCIÓN DE PRESIONES DEL SUELO', pX0 - 10, 26);

  const baseFootY = 170;
  const footHPx = Math.max(30, (st.hMm / 1000.0) * sc * 1.5);
  const footTopY = baseFootY - footHPx;

  // Corte de la zapata
  ctx.fillStyle = pal.concreteFill;
  ctx.strokeStyle = pal.concreteStroke;
  ctx.lineWidth = 2.0;
  ctx.fillRect(pX0, footTopY, pW, footHPx);
  ctx.strokeRect(pX0, footTopY, pW, footHPx);

  // Parrilla inferior (siempre presente) y parrilla superior (si hay despegue o h >= 70 cm)
  ctx.strokeStyle = pal.rebarColor;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(pX0 + 10, baseFootY - 6);
  ctx.lineTo(pX1 - 10, baseFootY - 6);
  ctx.stroke();
  if (st.needTopSteel) {
    ctx.strokeStyle = pal.punchStroke;
    ctx.lineWidth = 2.0;
    ctx.setLineDash([6, 3]);
    ctx.beginPath();
    ctx.moveTo(pX0 + 10, footTopY + 6);
    ctx.lineTo(pX1 - 10, footTopY + 6);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = pal.punchStroke;
    ctx.font = 'bold 9.5px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Parrilla superior', pX1 - 6, footTopY - 5);
  }

  // Columna saliendo hacia arriba
  const colPW = Math.max(25, (st.cxMm / 1000.0) * sc * 1.5);
  const colPX = pX0 + pW / 2.0 - colPW / 2.0;
  ctx.fillStyle = pal.colFill;
  ctx.strokeStyle = pal.colStroke;
  ctx.fillRect(colPX, footTopY - 70, colPW, 70);
  ctx.strokeRect(colPX, footTopY - 70, colPW, 70);

  // Diagrama de presiones del suelo hacia arriba
  const soilBaseY = baseFootY + 10;
  const qScale = 85.0 / Math.max(100.0, st.quMax);
  const hPressLeft = st.quMin * qScale;
  const hPressRight = st.quMax * qScale;

  ctx.fillStyle = pal.soilFill;
  ctx.beginPath();
  ctx.moveTo(pX0, soilBaseY);
  ctx.lineTo(pX1, soilBaseY);
  ctx.lineTo(pX1, soilBaseY + hPressRight);
  ctx.lineTo(pX0, soilBaseY + hPressLeft);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = pal.soilStroke;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(pX0, soilBaseY + hPressLeft);
  ctx.lineTo(pX1, soilBaseY + hPressRight);
  ctx.stroke();

  // Flechas de presión del suelo hacia arriba
  ctx.lineWidth = 1.2;
  for (let x = pX0 + 15; x <= pX1 - 15; x += 30) {
    const t = (x - pX0) / pW;
    const hp = soilBaseY + (hPressLeft * (1.0 - t) + hPressRight * t);
    ctx.beginPath();
    ctx.moveTo(x, hp);
    ctx.lineTo(x, soilBaseY);
    ctx.stroke();
    // Punta de flecha hacia arriba
    ctx.beginPath();
    ctx.moveTo(x - 3, soilBaseY + 6);
    ctx.lineTo(x, soilBaseY);
    ctx.lineTo(x + 3, soilBaseY + 6);
    ctx.stroke();
  }

  // Textos y etiquetas en perfil
  ctx.fillStyle = pal.soilStroke;
  ctx.font = 'bold 11px JetBrains Mono, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`qu = ${st.quMin.toFixed(1)} kPa`, pX0, soilBaseY + hPressLeft + 20);
  ctx.textAlign = 'right';
  ctx.fillText(`qu = ${st.quMax.toFixed(1)} kPa`, pX1, soilBaseY + hPressRight + 20);

  ctx.fillStyle = pal.punchStroke;
  ctx.textAlign = 'left';
  ctx.fillText(`--- Sección Crítica Punzonamiento (a d/2)`, pX0, H - 28);
  ctx.fillStyle = pal.shearBeamStroke;
  ctx.fillText(`--- Sección Crítica Cortante como Viga (a d)`, pX0 + 260, H - 28);
}

function updateSim71Tachometer(dcrSoil, dcrPunch, dcrBeam, inKern, aplastOk, isWallStrip) {
  const card = document.getElementById('sim71-tachometer-card');
  if (!card) return;

  const setBar = (barId, pctId, ratio, warnThreshold, naLabel) => {
    const barEl = document.getElementById(barId);
    const pctEl = document.getElementById(pctId);
    if (naLabel) {
      if (barEl) {
        barEl.style.width = '0%';
        barEl.style.background = '#94A3B8';
      }
      if (pctEl) pctEl.textContent = naLabel;
      return;
    }
    const pctVal = Number.isFinite(ratio) ? Math.max(0, ratio * 100) : 120;
    const widthPct = Math.min(100, pctVal);
    let bg = 'linear-gradient(90deg, #16A34A, #22C55E)';
    if (!Number.isFinite(ratio) || ratio > 1.0) {
      bg = 'linear-gradient(90deg, #DC2626, #EF4444)';
    } else if (ratio > (warnThreshold || 0.85)) {
      bg = 'linear-gradient(90deg, #D97706, #F59E0B)';
    } else if (ratio > 0.65) {
      bg = 'linear-gradient(90deg, #2563EB, #3B82F6)';
    }
    if (barEl) {
      barEl.style.width = `${widthPct.toFixed(1)}%`;
      barEl.style.background = bg;
    }
    if (pctEl) {
      pctEl.textContent = Number.isFinite(ratio) ? `${pctVal.toFixed(1)}% (D/C = ${ratio.toFixed(2)})` : 'Excedido';
    }
  };

  setBar('sim71-bar-soil', 'sim71-pct-soil', dcrSoil, 0.90, null);
  setBar('sim71-bar-punch', 'sim71-pct-punch', dcrPunch, 0.85, isWallStrip ? 'N/A (1D)' : null);
  setBar('sim71-bar-beam', 'sim71-pct-beam', dcrBeam, 0.85, null);

  const govDcr = Math.max(dcrSoil, dcrPunch, dcrBeam);

  const needle = document.getElementById('sim71-tacho-needle');
  if (needle) {
    let pctNeedle = 12;
    if (dcrSoil > 1.0 || dcrPunch > 1.0 || dcrBeam > 1.0) {
      pctNeedle = Math.min(97, 85 + Math.max(0, govDcr - 1.0) * 35);
    } else if (!inKern || !aplastOk) {
      pctNeedle = 74;
    } else if (govDcr > 0.85) {
      pctNeedle = 65 + ((govDcr - 0.85) / 0.15) * 20;
    } else if (govDcr > 0.65) {
      pctNeedle = 38 + ((govDcr - 0.65) / 0.20) * 27;
    } else {
      pctNeedle = Math.max(4, (govDcr / 0.65) * 38);
    }
    needle.style.left = `${pctNeedle.toFixed(1)}%`;
  }

  const isDarkTacho = document.documentElement.getAttribute('data-theme') === 'dark';
  const badge = document.getElementById('sim71-dcr-badge');
  const msg = document.getElementById('sim71-regime-msg');
  const applyBadgePalette = (kind) => {
    if (!badge) return;
    if (kind === 'danger') {
      badge.style.background = isDarkTacho ? 'rgba(239, 68, 68, 0.2)' : '#FEE2E2';
      badge.style.color = isDarkTacho ? '#FCA5A5' : '#991B1B';
      badge.style.borderColor = isDarkTacho ? '#F87171' : '#EF4444';
    } else if (kind === 'warn') {
      badge.style.background = isDarkTacho ? 'rgba(245, 158, 11, 0.2)' : '#FEF3C7';
      badge.style.color = isDarkTacho ? '#FDE68A' : '#92400E';
      badge.style.borderColor = isDarkTacho ? '#FBBF24' : '#F59E0B';
    } else if (kind === 'info') {
      badge.style.background = isDarkTacho ? 'rgba(59, 130, 246, 0.2)' : '#DBEAFE';
      badge.style.color = isDarkTacho ? '#93C5FD' : '#1E40AF';
      badge.style.borderColor = isDarkTacho ? '#60A5FA' : '#3B82F6';
    } else {
      badge.style.background = isDarkTacho ? 'rgba(16, 185, 129, 0.2)' : '#DCFCE7';
      badge.style.color = isDarkTacho ? '#6EE7B7' : '#166534';
      badge.style.borderColor = isDarkTacho ? '#34D399' : '#22C55E';
    }
  };

  if (dcrSoil > 1.0) {
    if (badge) {
      badge.textContent = `ZONA 4 • CAPACIDAD DE SUELO EXCEDIDA (D/C = ${dcrSoil.toFixed(2)})`;
      applyBadgePalette('danger');
    }
    if (msg) msg.textContent = 'Areq supera Aprov en condiciones de servicio; aumente las dimensiones B o L en planta.';
  } else if (dcrPunch > 1.0) {
    if (badge) {
      badge.textContent = `ZONA 4 • PUNZONAMIENTO EXCEDIDO (D/C = ${dcrPunch.toFixed(2)})`;
      applyBadgePalette('danger');
    }
    if (msg) msg.textContent = 'Cortante bidireccional Vu1 > φVc1 en el perímetro crítico a d/2; incremente el espesor h.';
  } else if (dcrBeam > 1.0) {
    if (badge) {
      badge.textContent = `ZONA 4 • CORTANTE 1D EXCEDIDO (D/C = ${dcrBeam.toFixed(2)})`;
      applyBadgePalette('danger');
    }
    if (msg) msg.textContent = 'El cortante como viga a distancia d supera φVc2; incremente el peralte efectivo d o f\'c.';
  } else if (!inKern || !aplastOk) {
    if (badge) {
      badge.textContent = !aplastOk
        ? `ZONA 3 • ALERTA APLASTAMIENTO (D/C máx = ${govDcr.toFixed(2)})`
        : `ZONA 3 • EXCÉNTRICA SIN NÚCLEO CENTRAL (D/C = ${govDcr.toFixed(2)})`;
      applyBadgePalette('warn');
    }
    if (msg) msg.textContent = !aplastOk
      ? 'Resiste el suelo y cortantes, pero Pu supera φPn de aplastamiento: disponga espigos (dowels) NSR-10 C.15.8.1.2.'
      : 'Excentricidad supera L/6 o B/6: verifique redistribución de presiones sin tracción en el contacto suelo-zapata.';
  } else if (govDcr > 0.85) {
    if (badge) {
      badge.textContent = `ZONA 2 • DESEMPEÑO ÓPTIMO (D/C máx = ${govDcr.toFixed(2)})`;
      applyBadgePalette('info');
    }
    if (msg) msg.textContent = 'Diseño eficiente cerca de capacidad admisible y cortante bidireccional sin estribos (NSR-10 C.15).';
  } else {
    if (badge) {
      badge.textContent = `ZONA 1 • HOLGADO Y SEGURO (D/C máx = ${govDcr.toFixed(2)})`;
      applyBadgePalette('ok');
    }
    if (msg) msg.textContent = 'Amplia reserva en área geotécnica, punzonamiento a d/2, cortante como viga y aplastamiento.';
  }
}

function loadSim71Preset(key) {
  const set = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
    const numEl = document.getElementById(`${id}-num`);
    if (numEl) {
      numEl.value = (id === 'sim71-l' || id === 'sim71-b') ? Number(v).toFixed(2) : v;
    }
  };
  let isSquare = false;
  if (key === 'ej71_cuadrada') {
    // Ejemplo 7.1: 100 tonf D, 70 tonf L, col 45x45 cm, qadm = 25 ton/m2 = 245 kPa, Df = 1.5 m, B=L=2.80 m, h=60 cm
    set('sim71-pd', 980); set('sim71-pl', 686); set('sim71-mux', 0); set('sim71-muy', 0);
    set('sim71-qadm', 245); set('sim71-df', 1.50); set('sim71-gammas', 17.0);
    set('sim71-b', 2.80); set('sim71-l', 2.80); set('sim71-h', 60);
    set('sim71-cx', 45); set('sim71-cy', 45); set('sim71-fc', '28'); set('sim71-bar', '8');
    isSquare = true;
  } else if (key === 'ej72_excentrica') {
    // Ejemplo 7.2: Pu = 1.2(820)+1.6(510) = 1800 kN, Momento 220 kN·m a lo largo de L (Muy=220), 2.60 x 3.20 m, h = 65 cm
    set('sim71-pd', 820); set('sim71-pl', 510); set('sim71-mux', 0); set('sim71-muy', 220);
    set('sim71-qadm', 250); set('sim71-df', 1.60); set('sim71-gammas', 18.0);
    set('sim71-b', 2.60); set('sim71-l', 3.20); set('sim71-h', 65);
    set('sim71-cx', 40); set('sim71-cy', 50); set('sim71-fc', '28'); set('sim71-bar', '6');
  } else if (key === 'ej73_biaxial') {
    // Ejemplo 7.3: Zapata rectangular biaxial Pu = 1560 kN, Muy = 150 kN·m (en L), Mux = 95 kN·m (en B), 3.20 x 2.80 m, h = 60 cm
    set('sim71-pd', 700); set('sim71-pl', 450); set('sim71-mux', 95); set('sim71-muy', 150);
    set('sim71-qadm', 260); set('sim71-df', 1.60); set('sim71-gammas', 18.0);
    set('sim71-b', 2.80); set('sim71-l', 3.20); set('sim71-h', 60);
    set('sim71-cx', 45); set('sim71-cy', 45); set('sim71-fc', '28'); set('sim71-bar', '6');
  } else if (key === 'punzonamiento_critico') {
    // Zapata delgada con punzonamiento crítico para demostrar falla Zona 4
    set('sim71-pd', 1300); set('sim71-pl', 850); set('sim71-mux', 0); set('sim71-muy', 0);
    set('sim71-qadm', 280); set('sim71-df', 1.50); set('sim71-gammas', 18.0);
    set('sim71-b', 3.00); set('sim71-l', 3.00); set('sim71-h', 40);
    set('sim71-cx', 35); set('sim71-cy', 35); set('sim71-fc', '21'); set('sim71-bar', '6');
    isSquare = true;
  } else if (key === 'ej76_aplastamiento') {
    // Ejemplo 7.6: Columna 45x45 cm, Pu = 3400 kN, zapata 3.20x3.20 m, h=80 cm (segura a cortante), f'c,zap = 21 MPa
    set('sim71-pd', 1400); set('sim71-pl', 1075); set('sim71-mux', 0); set('sim71-muy', 0);
    set('sim71-qadm', 280); set('sim71-df', 1.50); set('sim71-gammas', 18.0);
    set('sim71-b', 3.20); set('sim71-l', 3.20); set('sim71-h', 80);
    set('sim71-cx', 45); set('sim71-cy', 45); set('sim71-fc', '21'); set('sim71-bar', '7');
    isSquare = true;
  } else if (key === 'ej77_corrido') {
    // Ejemplo 7.7: Cimiento corrido por franja 1.00 m bajo muro bw = 20 cm, B = 2.10 m, h = 40 cm
    set('sim71-pd', 180); set('sim71-pl', 80); set('sim71-mux', 0); set('sim71-muy', 0);
    set('sim71-qadm', 150); set('sim71-df', 1.20); set('sim71-gammas', 18.0);
    set('sim71-b', 2.10); set('sim71-l', 1.00); set('sim71-h', 40);
    set('sim71-cx', 100); set('sim71-cy', 20); set('sim71-fc', '21'); set('sim71-bar', '5');
  }
  const sqCheck = document.getElementById('sim71-square');
  if (sqCheck) sqCheck.checked = isSquare;
  toggleSim71Square(false);
  updateSim71();
}

/**
 * ============================================================================
 * SIMULADOR 7.2: ZAPATA MEDIANERA CON VIGA DE ENLACE (STRAP FOOTING)
 * ============================================================================
 */
function updateSim72() {
  const sInput = document.getElementById('sim72-s');
  if (!sInput) return;

  const S    = parseFloat(sInput.value);                                  // m (luz entre ejes de columnas)
  const P1   = parseFloat(document.getElementById('sim72-p1').value);     // kN (carga columna 1 exterior lindero)
  const P2   = parseFloat(document.getElementById('sim72-p2').value);     // kN (carga columna 2 interior)
  const c1Cm = parseFloat(document.getElementById('sim72-c1').value);     // cm (lado col 1)
  const c2Cm = parseFloat(document.getElementById('sim72-c2').value);     // cm (lado col 2)
  const qe   = parseFloat(document.getElementById('sim72-qe').value);     // kPa (presión neta admisible)
  const L1   = parseFloat(document.getElementById('sim72-l1').value);     // m (largo zapata exterior perpendicular al lindero)
  const B1   = parseFloat(document.getElementById('sim72-b1').value);     // m (ancho zapata exterior paralelo al lindero)
  const B2   = parseFloat(document.getElementById('sim72-b2').value);     // m (lado zapata interior cuadrada)
  const bvCm = parseFloat(document.getElementById('sim72-bv').value);     // cm (base viga de enlace)
  const hvCm = parseFloat(document.getElementById('sim72-hv').value);     // cm (altura viga de enlace)
  const fc   = parseFloat(document.getElementById('sim72-fc').value);     // MPa
  const fy   = 420.0;

  // Actualizar valores de control
  document.getElementById('val-sim72-s').textContent  = `${S.toFixed(2)} m`;
  document.getElementById('val-sim72-p1').textContent = `${P1.toFixed(0)} kN`;
  document.getElementById('val-sim72-p2').textContent = `${P2.toFixed(0)} kN`;
  document.getElementById('val-sim72-l1').textContent = `${L1.toFixed(2)} m`;
  document.getElementById('val-sim72-b1').textContent = `${B1.toFixed(2)} m`;
  document.getElementById('val-sim72-b2').textContent = `${B2.toFixed(2)} m`;
  document.getElementById('val-sim72-bv').textContent = `${bvCm.toFixed(0)} cm`;
  document.getElementById('val-sim72-hv').textContent = `${hvCm.toFixed(0)} cm`;

  const c1M = c1Cm / 100.0;
  const c2M = c2Cm / 100.0;
  const bvM = bvCm / 100.0;
  const hvM = hvCm / 100.0;
  const dvMm = hvCm * 10.0 - 60.0; // d efectivo viga

  // 1. Excentricidad del lindero
  const e = L1 / 2.0 - c1M / 2.0; // Distancia entre el eje de la col 1 y el centroide de la zapata 1

  // 2. Equilibrio estático del sistema respecto a la Columna 2
  // R1 * (S - e) = P1 * S -> R1 = P1 * S / (S - e)
  const arm = Math.max(0.5, S - e);
  const R1 = (P1 * S) / arm;
  const R2 = P1 + P2 - R1;

  // 3. Presiones de contacto bajo las zapatas en servicio (incluye chequeo Z2 con 100% P2 descargada)
  const q1 = R1 / (B1 * L1);
  const q2R2 = R2 / Math.pow(B2, 2);
  const q2Full = P2 / Math.pow(B2, 2);
  const q2Gov = Math.max(q2R2, q2Full);

  // 4. Solicitaciones mayoradas en la viga de enlace (suponiendo factor de mayoración promedio 1.35)
  const fact = 1.35;
  const Pu1 = P1 * fact;
  const Ru1 = R1 * fact;

  // Momento flector máximo exacto en la viga de enlace (en el punto de cortante nulo x0 = Pu1 / wu1)
  const wu1 = Ru1 / Math.max(L1, 0.2);
  const x0 = Math.min(L1, Pu1 / Math.max(wu1, 1e-6));
  const MuViga = Math.abs(-Pu1 * Math.max(0, x0 - c1M / 2.0) + 0.5 * wu1 * x0 * x0); // kN·m exacto
  const VuViga = Ru1 - Pu1; // kN (cortante en la viga de enlace)

  // 5. Diseño a flexión de la viga de enlace (acero superior)
  const RnViga = (MuViga * 1e6) / (0.90 * (bvM * 1000.0) * Math.pow(dvMm, 2));
  const discViga = 1.0 - (2.0 * RnViga) / (0.85 * fc);
  let AsViga = 0;
  if (discViga > 0) {
    const rhoV = ((0.85 * fc) / fy) * (1.0 - Math.sqrt(discViga));
    AsViga = rhoV * (bvM * 1000.0) * dvMm;
  }
  const AsMinViga = Math.max(0.25 * Math.sqrt(fc) / fy, 1.4 / fy) * (bvM * 1000.0) * dvMm;
  const AsGovViga = Math.max(AsViga, AsMinViga);

  // Capacidad de cortante de la viga de enlace
  const phiVcViga = (0.75 * 0.17 * Math.sqrt(fc) * (bvM * 1000.0) * dvMm) / 1000.0; // kN

  // Actualizar resultados en el DOM
  document.getElementById('res72-e').textContent =
    `e = ${e.toFixed(3)} m (L1/2 = ${(L1 / 2).toFixed(2)} m, c1/2 = ${(c1M / 2).toFixed(2)} m)`;
  document.getElementById('res72-r1').textContent =
    `R1 = ${R1.toFixed(1)} kN (amplif. = ${(R1 / P1).toFixed(2)} × P1 = ${P1.toFixed(0)} kN)`;
  document.getElementById('res72-r2').textContent =
    `R2 = ${R2.toFixed(1)} kN (descarga = ${(P2 - R2).toFixed(1)} kN respecto a P2)`;
  document.getElementById('res72-q1').textContent =
    `q1 = ${q1.toFixed(1)} kPa ${q1 <= qe ? '≤' : '>'} qe = ${qe.toFixed(0)} kPa`;
  document.getElementById('res72-q2').textContent =
    `q2(R2) = ${q2R2.toFixed(1)} kPa | q2(100% P2) = ${q2Full.toFixed(1)} kPa ${q2Gov <= qe ? '≤' : '>'} qe = ${qe.toFixed(0)} kPa`;
  document.getElementById('res72-muv').textContent =
    `Mu,viga = ${MuViga.toFixed(1)} kN·m (Tracción superior)`;
  document.getElementById('res72-vuv').textContent =
    `Vu,viga = ${VuViga.toFixed(1)} kN | φVc = ${phiVcViga.toFixed(1)} kN`;
  document.getElementById('res72-asv').textContent = discViga > 0
    ? `As,sup = ${AsGovViga.toFixed(0)} mm² (${(AsGovViga / 510.0).toFixed(1)} No.8) | As,mín = ${AsMinViga.toFixed(0)} mm²`
    : 'Sección de viga insuficiente (aumente hv)';

  // Estado global
  const statusEl = document.getElementById('res72-status');
  if (e <= 0) {
    statusEl.className = 'status-badge status-warn';
    statusEl.innerHTML = `⚠️ SIN EXCENTRICIDAD: L1 es menor o igual al ancho de la columna c1. No hay condición de lindero.`;
  } else if (q1 > qe) {
    statusEl.className = 'status-badge status-danger';
    statusEl.innerHTML = `❌ PRESIÓN EXCEDIDA EN ZAPATA EXTERIOR: q1 = ${q1.toFixed(1)} kPa > qe = ${qe.toFixed(0)} kPa. Aumente B1 o L1.`;
  } else if (q2Gov > qe) {
    statusEl.className = 'status-badge status-danger';
    statusEl.innerHTML = `❌ PRESIÓN EXCEDIDA EN ZAPATA INTERIOR: q2(100% P2) = ${q2Full.toFixed(1)} kPa > qe = ${qe.toFixed(0)} kPa. Aumente B2.`;
  } else if (discViga <= 0) {
    statusEl.className = 'status-badge status-danger';
    statusEl.innerHTML = `❌ VIGA DE ENLACE INSUFICIENTE A FLEXIÓN: Aumente la altura hv de la viga para soportar el momento de volcamiento.`;
  } else if (VuViga > phiVcViga) {
    statusEl.className = 'status-badge status-warn';
    statusEl.innerHTML = `⚠️ CORTANTE EN VIGA DE ENLACE EXCEDE φVc (${VuViga.toFixed(1)} > ${phiVcViga.toFixed(1)} kN): Diseñe estribos cerrados para Vs = ${((VuViga - phiVcViga)/0.75).toFixed(1)} kN o aumente bv×hv.`;
  } else {
    statusEl.className = 'status-badge status-ok';
    statusEl.innerHTML = `✅ VIGA DE ENLACE Y ZAPATAS VERIFICADAS: Volcamiento equilibrado, presiones admisibles cumplidas y viga dimensionada correctamente.`;
  }

  drawSim72Canvas({
    S, P1, P2, R1, R2, e, L1, B1, B2,
    c1M, c2M, bvM, hvM, MuViga, VuViga, x0
  });
}

function drawSim72Canvas(st) {
  const canvas = document.getElementById('canvas-sim72');
  if (!canvas) return;
  const _hidpi = typeof window.setupHiDPICanvas === 'function' ? window.setupHiDPICanvas(canvas) : null;
  const ctx = _hidpi ? _hidpi.ctx : canvas.getContext('2d');
  const W = _hidpi ? _hidpi.width : canvas.width;
  const H = _hidpi ? _hidpi.height : canvas.height;
  const pal = getThemePaletteMod07();
  drawGridMod07(ctx, W, H, pal);

  ctx.fillStyle = pal.textMain;
  ctx.font = 'bold 13px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('MODELO ESTRUCTURAL DE LA ZAPATA MEDIANERA Y VIGA DE ENLACE', 24, 26);

  // Escala horizontal
  const totalLength = st.S + st.B2 / 2.0 + 0.5;
  const sc = 760.0 / totalLength;
  const xLindero = 55;
  const col1X = xLindero + (st.c1M / 2.0) * sc;
  const col2X = col1X + st.S * sc;

  const groundY = 190;
  const beamTopY = groundY - 45;
  const beamBotY = beamTopY + (st.hvM * 20.0);

  // Línea roja discontinua de lindero
  ctx.strokeStyle = pal.dangerColor;
  ctx.lineWidth = 2.0;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(xLindero, 45);
  ctx.lineTo(xLindero, H - 40);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = pal.dangerColor;
  ctx.font = 'bold 11px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('LINDERO (LÍMITE DE PROPIEDAD)', xLindero + 6, 60);

  // Zapata Exterior 1 (inicia justo en el lindero)
  const z1W = st.L1 * sc;
  const z1H = 35;
  const z1X0 = xLindero;
  ctx.fillStyle = pal.concreteFill;
  ctx.strokeStyle = pal.concreteStroke;
  ctx.lineWidth = 1.8;
  ctx.fillRect(z1X0, groundY, z1W, z1H);
  ctx.strokeRect(z1X0, groundY, z1W, z1H);

  // Zapata Interior 2 (centrada en Columna 2)
  const z2W = st.B2 * sc;
  const z2H = 40;
  const z2X0 = col2X - z2W / 2.0;
  ctx.fillRect(z2X0, groundY, z2W, z2H);
  ctx.strokeRect(z2X0, groundY, z2W, z2H);

  // Viga de Enlace conectando ambas zapatas
  ctx.fillStyle = pal.beamFill;
  ctx.strokeStyle = pal.beamStroke;
  ctx.lineWidth = 2.2;
  const beamLeft = xLindero;
  const beamRight = col2X + (st.c2M / 2.0) * sc;
  ctx.fillRect(beamLeft, beamTopY, beamRight - beamLeft, beamBotY - beamTopY);
  ctx.strokeRect(beamLeft, beamTopY, beamRight - beamLeft, beamBotY - beamTopY);

  // Columna 1 (Exterior) y Columna 2 (Interior)
  const col1W = st.c1M * sc;
  const col2W = st.c2M * sc;
  ctx.fillStyle = pal.colFill;
  ctx.strokeStyle = pal.colStroke;
  ctx.fillRect(xLindero, beamTopY - 60, col1W, 60);
  ctx.strokeRect(xLindero, beamTopY - 60, col1W, 60);
  ctx.fillRect(col2X - col2W / 2.0, beamTopY - 60, col2W, 60);
  ctx.strokeRect(col2X - col2W / 2.0, beamTopY - 60, col2W, 60);

  // Flechas de carga de las columnas (P1 y P2) hacia abajo
  ctx.strokeStyle = pal.dangerColor;
  ctx.fillStyle = pal.dangerColor;
  ctx.lineWidth = 2.2;

  const drawArrowDown = (x, yTop, len, label) => {
    ctx.beginPath();
    ctx.moveTo(x, yTop - len);
    ctx.lineTo(x, yTop);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 5, yTop - 10);
    ctx.lineTo(x, yTop);
    ctx.lineTo(x + 5, yTop - 10);
    ctx.fill();
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, yTop - len - 6);
  };

  drawArrowDown(col1X, beamTopY - 60, 35, `P1=${st.P1.toFixed(0)} kN`);
  drawArrowDown(col2X, beamTopY - 60, 35, `P2=${st.P2.toFixed(0)} kN`);

  // Flechas de reacción del suelo (R1 y R2) hacia arriba
  const drawArrowUp = (x, yBot, len, label) => {
    ctx.strokeStyle = pal.okColor;
    ctx.fillStyle = pal.okColor;
    ctx.beginPath();
    ctx.moveTo(x, yBot + len);
    ctx.lineTo(x, yBot);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 5, yBot + 10);
    ctx.lineTo(x, yBot);
    ctx.lineTo(x + 5, yBot + 10);
    ctx.fill();
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, yBot + len + 16);
  };

  const cZ1X = z1X0 + z1W / 2.0;
  drawArrowUp(cZ1X, groundY + z1H, 30, `R1=${st.R1.toFixed(0)} kN`);
  drawArrowUp(col2X, groundY + z2H, 30, `R2=${st.R2.toFixed(0)} kN`);

  // Diagrama cualitativo de Momento Flector en la viga de enlace
  const diagBaseY = H - 55;
  ctx.strokeStyle = pal.concreteStroke;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(col1X, diagBaseY);
  ctx.lineTo(col2X, diagBaseY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Curva parabólica exacta bajo Z1 (0..L1) seguida de tramo lineal hasta col2X
  const z1RightX = z1X0 + z1W;
  const x0Ratio = st.L1 > 0.05 ? Math.min(1.0, Math.max(0.15, (st.x0 || st.L1 * 0.65) / st.L1)) : 0.65;
  const xPeakPx = xLindero + x0Ratio * z1W;
  const peakH = 38;
  const mAtL1 = Math.max(12, peakH * 0.86);
  ctx.strokeStyle = pal.beamStroke;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(xLindero, diagBaseY);
  const stepsZ1 = 18;
  for (let i = 1; i <= stepsZ1; i++) {
    const t = i / stepsZ1;
    const xM = t * st.L1;
    const px = xLindero + t * z1W;
    // Forma parabólica: sube suavemente hasta x0 y luego desciende al borde L1
    const c1Half = st.c1M / 2.0;
    const mRel = (0.5 * (st.R1 / st.L1) * xM * xM - st.P1 * Math.max(0, xM - c1Half)) / Math.max(1e-3, st.MuViga / 1.35);
    const py = diagBaseY - Math.max(0, Math.min(1.05, mRel)) * peakH;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(col2X, diagBaseY);
  ctx.stroke();

  ctx.fillStyle = pal.beamStroke;
  ctx.font = 'bold 11px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`Mu,viga = -${st.MuViga.toFixed(1)} kN·m (Parábola en Z1, lineal en luz libre)`, Math.max((col1X + col2X) / 2.0, xPeakPx + 50), diagBaseY - 42);

  ctx.fillStyle = pal.textSub;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillText(`Luz entre ejes S = ${st.S.toFixed(2)} m | Excentricidad e = ${st.e.toFixed(3)} m`, (col1X + col2X) / 2.0, groundY - 55);
}

function loadSim72Preset(key) {
  const set = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };
  if (key === 'ej73_medianera') {
    // Ejemplo 7.3: Zapata medianera c1=40, c2=40, P1=800 kN, P2=1400 kN, S=6.00 m, L1=1.80, B1=3.50, B2=3.10, bv=40, hv=80
    set('sim72-s', 6.00); set('sim72-p1', 800); set('sim72-p2', 1400);
    set('sim72-c1', 40); set('sim72-c2', 40); set('sim72-qe', 150);
    set('sim72-l1', 1.80); set('sim72-b1', 3.50); set('sim72-b2', 3.10);
    set('sim72-bv', 40); set('sim72-hv', 80); set('sim72-fc', '28');
  } else if (key === 'ej75_combinada') {
    // Ejemplo 7.5: Sistema equivalente 2 columnas S=4.50 m, P1=850 kN, P2=1450 kN, L1=2.20, B1=3.50, B2=3.10, bv=60, hv=90
    set('sim72-s', 4.50); set('sim72-p1', 850); set('sim72-p2', 1450);
    set('sim72-c1', 40); set('sim72-c2', 50); set('sim72-qe', 154);
    set('sim72-l1', 2.20); set('sim72-b1', 3.50); set('sim72-b2', 3.10);
    set('sim72-bv', 60); set('sim72-hv', 90); set('sim72-fc', '28');
  } else if (key === 'lindero_critico') {
    // Lindero crítico con zapata exterior subdimensionada para mostrar exceso de presión q1 > qe
    set('sim72-s', 5.00); set('sim72-p1', 1200); set('sim72-p2', 1500);
    set('sim72-c1', 40); set('sim72-c2', 45); set('sim72-qe', 120);
    set('sim72-l1', 1.50); set('sim72-b1', 3.50); set('sim72-b2', 3.00);
    set('sim72-bv', 35); set('sim72-hv', 65); set('sim72-fc', '28');
  }
  updateSim72();
}

window.redrawAllSimulators = () => {
  updateSim71();
  updateSim72();
};

document.addEventListener('DOMContentLoaded', () => {
  updateSim71();
  updateSim72();
  const themeBtn = document.getElementById('btn-theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      setTimeout(() => {
        updateSim71();
        updateSim72();
      }, 30);
    });
  }
});
