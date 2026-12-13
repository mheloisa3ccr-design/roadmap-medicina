/**
 * clinical_calculators_plugin.js — Exemplo prático do princípio SOLID Open-Closed (OCP)
 *
 * Este arquivo adiciona uma nova aba ("Calculadoras Clínicas") ao aplicativo
 * sem modificar nenhuma linha de index.html, registry.js ou engine.js.
 */
(function (global) {
  "use strict";

  if (!global.StudyRoadmap) return;

  global.StudyRoadmap.registerTabPlugin({
    id: "clinical_calcs",
    label: "Calculadoras (Plugin OCP)",
    render(container) {
      container.innerHTML = `
        <div class="panel">
          <div class="panel-header">
            <div>
              <h2>Calculadoras Clínicas à Beira-Leito (Plugin OCP)</h2>
              <p class="muted">
                Plugin independente registrado via <code>StudyRoadmap.registerTabPlugin()</code> sem alterar o núcleo da aplicação.
              </p>
            </div>
          </div>

          <div class="grid-2">
            <!-- 1. Sódio Corrigido + Osmolalidade (Nefro S1 / Endo S2) -->
            <div class="mini-card">
              <h3>1. Sódio Corrigido pela Glicemia &amp; Osmolalidade</h3>
              <p class="muted small-txt">Fórmula de Katz (1,6 mEq/L a cada 100 mg/dL acima de 100) ou Hillier (2,4 se glicemia &gt; 400).</p>
              <div class="filter-grid" style="margin-top:10px">
                <div><label class="field-lbl" for="c-na">Na⁺ medido (mEq/L)</label><input id="c-na" type="number" class="input" value="128" /></div>
                <div><label class="field-lbl" for="c-glu">Glicose (mg/dL)</label><input id="c-glu" type="number" class="input" value="500" /></div>
                <div><label class="field-lbl" for="c-ur">Ureia (mg/dL)</label><input id="c-ur" type="number" class="input" value="48" /></div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-calc-na">Calcular</button>
              <div id="res-na" class="callout callout-practice" style="margin-top:10px"></div>
            </div>

            <!-- 2. Ânion Gap + Fórmula de Winter (Nefro S1) -->
            <div class="mini-card">
              <h3>2. Ânion Gap (AG) &amp; Fórmula de Winter</h3>
              <p class="muted small-txt">AG = Na⁺ - (Cl⁻ + HCO₃⁻). Normal: 8–12 mEq/L. Winter: PaCO₂ esp = 1,5 × HCO₃⁻ + 8 (±2).</p>
              <div class="filter-grid" style="margin-top:10px">
                <div><label class="field-lbl" for="ag-na">Na⁺ (mEq/L)</label><input id="ag-na" type="number" class="input" value="138" /></div>
                <div><label class="field-lbl" for="ag-cl">Cl⁻ (mEq/L)</label><input id="ag-cl" type="number" class="input" value="100" /></div>
                <div><label class="field-lbl" for="ag-hco3">HCO₃⁻ (mEq/L)</label><input id="ag-hco3" type="number" class="input" value="12" /></div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-calc-ag">Calcular</button>
              <div id="res-ag" class="callout callout-practice" style="margin-top:10px"></div>
            </div>

            <!-- 3. Clearance de Creatinina Cockcroft-Gault (Nefro S2/S3) -->
            <div class="mini-card">
              <h3>3. Clearance Estimado (Cockcroft-Gault)</h3>
              <p class="muted small-txt">Útil para ajuste rápido de fármacos à beira-leito (para estadiamento DRC usar CKD-EPI 2021).</p>
              <div class="filter-grid" style="margin-top:10px">
                <div><label class="field-lbl" for="cg-age">Idade (anos)</label><input id="cg-age" type="number" class="input" value="65" /></div>
                <div><label class="field-lbl" for="cg-wt">Peso (kg)</label><input id="cg-wt" type="number" class="input" value="70" /></div>
                <div><label class="field-lbl" for="cg-cr">Creatinina (mg/dL)</label><input id="cg-cr" type="number" step="0.1" class="input" value="1.8" /></div>
                <div>
                  <label class="field-lbl" for="cg-sex">Sexo</label>
                  <select id="cg-sex" class="input"><option value="M">Masculino</option><option value="F">Feminino (×0,85)</option></select>
                </div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-calc-cg">Calcular</button>
              <div id="res-cg" class="callout callout-practice" style="margin-top:10px"></div>
            </div>

            <!-- 4. Escore CURB-65 na PAC (Pneumo S3) -->
            <div class="mini-card">
              <h3>4. Escore CURB-65 (Pneumonia Adquirida na Comunidade)</h3>
              <p class="muted small-txt">Critério de decisão entre tratamento ambulatorial vs internação hospitalar/UTI (SBPT).</p>
              <div style="display:flex;flex-direction:column;gap:6px;margin:10px 0">
                <label><input type="checkbox" class="curb-cb" /> <strong>C</strong>onfusão mental (AMTS ≤ 8 ou desorientação)</label>
                <label><input type="checkbox" class="curb-cb" /> <strong>U</strong>reia &gt; 50 mg/dL (BUN &gt; 19 mg/dL)</label>
                <label><input type="checkbox" class="curb-cb" /> <strong>R</strong>espiração: FR ≥ 30 irpm</label>
                <label><input type="checkbox" class="curb-cb" /> <strong>B</strong>aixa PA: PAS &lt; 90 ou PAD ≤ 60 mmHg</label>
                <label><input type="checkbox" class="curb-cb" /> Idade ≥ <strong>65</strong> anos</label>
              </div>
              <div id="res-curb" class="callout callout-practice"></div>
            </div>
          </div>
        </div>
      `;

      function calcNa() {
        const na = Number(container.querySelector("#c-na").value) || 0;
        const glu = Number(container.querySelector("#c-glu").value) || 0;
        const ur = Number(container.querySelector("#c-ur").value) || 0;
        const factor = glu > 400 ? 2.4 : 1.6;
        const naCorr = na + factor * Math.max(0, (glu - 100) / 100);
        const osmEf = 2 * na + glu / 18;
        const osmTot = osmEf + ur / 6;
        container.querySelector("#res-na").innerHTML =
          `<strong>Na⁺ corrigido:</strong> ${naCorr.toFixed(1)} mEq/L (fator ${factor})<br>` +
          `<strong>Osmolalidade efetiva:</strong> ${osmEf.toFixed(1)} mOsm/kg (Total: ${osmTot.toFixed(1)})`;
      }

      function calcAg() {
        const na = Number(container.querySelector("#ag-na").value) || 0;
        const cl = Number(container.querySelector("#ag-cl").value) || 0;
        const hco3 = Number(container.querySelector("#ag-hco3").value) || 0;
        const ag = na - (cl + hco3);
        const winter = 1.5 * hco3 + 8;
        container.querySelector("#res-ag").innerHTML =
          `<strong>Ânion Gap:</strong> ${ag.toFixed(1)} mEq/L (${ag > 12 ? "AUMENTADO — pensar em CAD, lactato, uremia, intoxicações" : "Normal / Hiperclorêmica"})<br>` +
          `<strong>PaCO₂ esperada (Winter):</strong> ${(winter - 2).toFixed(1)} a ${(winter + 2).toFixed(1)} mmHg`;
      }

      function calcCg() {
        const age = Number(container.querySelector("#cg-age").value);
        const wt = Number(container.querySelector("#cg-wt").value);
        const rawCr = Number(container.querySelector("#cg-cr").value);
        if (!isFinite(age) || age <= 0 || !isFinite(wt) || wt <= 0 || !isFinite(rawCr) || rawCr <= 0) {
          container.querySelector("#res-cg").innerHTML = "<strong>Informe idade, peso e creatinina válidos (&gt; 0).</strong>";
          return;
        }
        const cr = Math.max(0.1, rawCr);
        const sex = container.querySelector("#cg-sex").value;
        let clcr = ((140 - age) * wt) / (72 * cr);
        if (sex === "F") clcr *= 0.85;
        clcr = Math.max(0, clcr);
        container.querySelector("#res-cg").innerHTML =
          `<strong>ClCr estimado:</strong> ${clcr.toFixed(1)} mL/min`;
      }

      function calcCurb() {
        const pts = container.querySelectorAll(".curb-cb:checked").length;
        let msg = "0–1 pts: Baixo risco — Tratamento ambulatorial (salvo hipoxemia, derrame pleural, instabilidade social ou impossibilidade VO).";
        if (pts === 2) msg = "2 pts: Risco intermediário — Considerar internação hospitalar ou observação curta.";
        if (pts >= 3) msg = "3–5 pts: Alto risco — Internação hospitalar obrigatória; avaliar UTI (se 4–5 pts).";
        container.querySelector("#res-curb").innerHTML = `<strong>Pontuação: ${pts}/5</strong><br>${msg}`;
      }

      var btnNa = container.querySelector("#btn-calc-na");
      var btnAg = container.querySelector("#btn-calc-ag");
      var btnCg = container.querySelector("#btn-calc-cg");
      if (btnNa) btnNa.addEventListener("click", calcNa);
      if (btnAg) btnAg.addEventListener("click", calcAg);
      if (btnCg) btnCg.addEventListener("click", calcCg);
      container.querySelectorAll(".curb-cb").forEach((cb) => cb.addEventListener("change", calcCurb));

      calcNa();
      calcAg();
      calcCg();
      calcCurb();
    },
  });
})(window);
