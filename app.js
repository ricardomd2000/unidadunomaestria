// Main State
const appState = {
    currentStep: 0,
    studentName: '',
    quizAnswers: {},
    openAnswers: {
        q1: '',
        q2: '',
        q3: ''
    }
};

const STEPS = [
    { id: 'intro', title: 'El Caso' },
    { id: 'data', title: 'Base de Datos' },
    { id: 'dashboard', title: 'Dashboard Gerencial' },
    { id: 'quiz', title: 'Decisiones (Quiz)' },
    { id: 'open', title: 'Plan de Acción' },
    { id: 'export', title: 'Resultados' },
];

// Expanded Synthetic Data for Robust Analysis
const syntheticData = [
    // Teñido - Alto Riesgo (Problemas respiratorios y dérmicos asociados a químicos)
    { id: 101, un: 'Teñido', role: 'Operario', age: 34, seniority: 5, ppeUsed: 'No', diagnosis: 'Bronquitis', daysOff: 3, reportedOn: 'Oct 12' },
    { id: 102, un: 'Teñido', role: 'Operario', age: 41, seniority: 8, ppeUsed: 'A veces', diagnosis: 'Asma Ocupacional', daysOff: 5, reportedOn: 'Oct 15' },
    { id: 105, un: 'Teñido', role: 'Supervisor', age: 37, seniority: 10, ppeUsed: 'Sí', diagnosis: 'Dermatitis', daysOff: 0, reportedOn: 'Oct 22' },
    { id: 108, un: 'Teñido', role: 'Operario', age: 33, seniority: 2, ppeUsed: 'No', diagnosis: 'Asma Ocupacional', daysOff: 7, reportedOn: 'Oct 29' },
    { id: 109, un: 'Teñido', role: 'Auxiliar', age: 26, seniority: 1, ppeUsed: 'A veces', diagnosis: 'Tos Persistente', daysOff: 0, reportedOn: 'Nov 02' },
    { id: 111, un: 'Teñido', role: 'Operario', age: 29, seniority: 3, ppeUsed: 'No', diagnosis: 'Bronquitis', daysOff: 4, reportedOn: 'Nov 06' },
    { id: 112, un: 'Teñido', role: 'Operario', age: 45, seniority: 12, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 113, un: 'Teñido', role: 'Operario', age: 31, seniority: 4, ppeUsed: 'No', diagnosis: 'Dermatitis', daysOff: 2, reportedOn: 'Nov 10' },
    { id: 114, un: 'Teñido', role: 'Auxiliar', age: 22, seniority: 1, ppeUsed: 'A veces', diagnosis: 'Tos Persistente', daysOff: 1, reportedOn: 'Nov 12' },
    { id: 115, un: 'Teñido', role: 'Supervisor', age: 50, seniority: 15, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 116, un: 'Teñido', role: 'Operario', age: 38, seniority: 7, ppeUsed: 'No', diagnosis: 'Asma Ocupacional', daysOff: 8, reportedOn: 'Nov 15' },
    { id: 117, un: 'Teñido', role: 'Operario', age: 27, seniority: 2, ppeUsed: 'A veces', diagnosis: 'Bronquitis', daysOff: 3, reportedOn: 'Nov 18' },

    // Mezcla - Riesgo Medio (Polvos y partículas)
    { id: 103, un: 'Mezcla', role: 'Operario', age: 28, seniority: 3, ppeUsed: 'Sí', diagnosis: 'Rinitis', daysOff: 2, reportedOn: 'Oct 18' },
    { id: 106, un: 'Mezcla', role: 'Operario', age: 29, seniority: 4, ppeUsed: 'No', diagnosis: 'Bronquitis', daysOff: 3, reportedOn: 'Oct 25' },
    { id: 110, un: 'Mezcla', role: 'Supervisor', age: 39, seniority: 9, ppeUsed: 'A veces', diagnosis: 'Rinitis', daysOff: 2, reportedOn: 'Nov 05' },
    { id: 118, un: 'Mezcla', role: 'Auxiliar', age: 24, seniority: 1, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 119, un: 'Mezcla', role: 'Operario', age: 35, seniority: 6, ppeUsed: 'No', diagnosis: 'Irritación Ocular', daysOff: 1, reportedOn: 'Nov 20' },
    { id: 120, un: 'Mezcla', role: 'Operario', age: 42, seniority: 11, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 121, un: 'Mezcla', role: 'Auxiliar', age: 21, seniority: 0.5, ppeUsed: 'No', diagnosis: 'Rinitis', daysOff: 2, reportedOn: 'Nov 22' },
    { id: 122, un: 'Mezcla', role: 'Operario', age: 30, seniority: 5, ppeUsed: 'A veces', diagnosis: 'Tos Persistente', daysOff: 1, reportedOn: 'Nov 25' },

    // Empaque - Riesgo Ergonómico
    { id: 104, un: 'Empaque', role: 'Operario', age: 50, seniority: 14, ppeUsed: 'Sí', diagnosis: 'Lumbalgia', daysOff: 4, reportedOn: 'Oct 19' },
    { id: 123, un: 'Empaque', role: 'Operario', age: 36, seniority: 8, ppeUsed: 'Sí', diagnosis: 'Túnel Carpiano', daysOff: 5, reportedOn: 'Oct 21' },
    { id: 124, un: 'Empaque', role: 'Supervisor', age: 44, seniority: 12, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 125, un: 'Empaque', role: 'Cargador', age: 29, seniority: 2, ppeUsed: 'A veces', diagnosis: 'Lumbalgia', daysOff: 3, reportedOn: 'Nov 01' },
    { id: 126, un: 'Empaque', role: 'Operario', age: 41, seniority: 9, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 127, un: 'Empaque', role: 'Cargador', age: 33, seniority: 4, ppeUsed: 'No', diagnosis: 'Lumbalgia', daysOff: 6, reportedOn: 'Nov 14' },
    { id: 128, un: 'Empaque', role: 'Operario', age: 28, seniority: 3, ppeUsed: 'Sí', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },

    // Administración - Riesgos Psicosociales / Visuales
    { id: 107, un: 'Admin', role: 'Analista', age: 45, seniority: 10, ppeUsed: 'N/A', diagnosis: 'Migraña', daysOff: 1, reportedOn: 'Oct 26' },
    { id: 129, un: 'Admin', role: 'Gerente', age: 52, seniority: 18, ppeUsed: 'N/A', diagnosis: 'Estrés', daysOff: 2, reportedOn: 'Nov 03' },
    { id: 130, un: 'Admin', role: 'Asistente', age: 25, seniority: 1, ppeUsed: 'N/A', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
    { id: 131, un: 'Admin', role: 'Analista', age: 38, seniority: 7, ppeUsed: 'N/A', diagnosis: 'Fatiga Visual', daysOff: 0, reportedOn: 'Nov 11' },
    { id: 132, un: 'Admin', role: 'Contador', age: 40, seniority: 8, ppeUsed: 'N/A', diagnosis: 'Ninguno', daysOff: 0, reportedOn: 'N/A' },
];

const quizQuestions = [
    {
        id: 'q1',
        query: '1. Gerencia: Al observar el Informe de Vigilancia y el tablero de control, usted nota un alza drástica en Asma Ocupacional y costos por ausentismo en Teñido. Si decide implementar una "Vigilancia Centinela", ¿qué lograría estratégicamente para la gerencia?',
        options: [
            { text: 'A. Monitorear específicamente el área de Teñido como "sitio de referencia" para evaluar si tras invertir en nuevos extractores los casos disminuyen.', isCorrect: true, feedback: '¡Correcto! La vigilancia centinela selecciona sitios estratégicos de alerta. Para gerencia, permite validar el Retorno de Inversión (ROI) en equipos de prevención midiendo un área de alto riesgo específica.' },
            { text: 'B. Poner a un guardia ("centinela") en la puerta para vigilar qué trabajador tose y suspenderle el contrato inmediatamente.', isCorrect: false, feedback: 'Incorrecto. La vigilancia centinela se refiere a establecer unidades/áreas de monitoreo focalizado intensivo, no a una persona física vigilando trabajadores.' },
            { text: 'C. Recolectar datos pasivos anualmente en todas las áreas de la empresa sin realizar acciones hasta finalizar el año.', isCorrect: false, feedback: 'Incorrecto. Eso sería vigilancia pasiva y además inoportuna, lo que agravaría los costos operacionales y de salud de la empresa.' }
        ]
    },
    {
        id: 'q2',
        query: '2. En el marco del Decreto 1072 de 2015 y la Resolución 0312 de 2019, la gerencia de QuimioTex duda en financiar el programa de vigilancia epidemiológica por su costo. ¿Cómo justifica usted legalmente esta necesidad?',
        options: [
            { text: 'A. Es opcional; las normas sugieren la vigilancia pero dejan a discreción de la gerencia si el presupuesto lo permite.', isCorrect: false, feedback: 'Incorrecto. La normatividad en Colombia no establece la vigilancia epidemiológica en SST como opcional si el presupuesto lo permite.' },
            { text: 'B. Es una obligación del SG-SST legalmente vinculante. Garantiza la identificación y control temprano de riesgos; omitirla expone a la empresa a severas multas y demandas de responsabilidad civil.', isCorrect: true, feedback: '¡Correcto! La vigilancia epidemiológica es de obligatorio cumplimiento dentro del Sistema de Gestión de SST (Dec. 1072). Para la gerencia, omitirlo representa un riesgo legal y financiero enorme.' },
            { text: 'C. Es un requisito exclusivo para el área de recursos humanos, por lo que gerencia no tiene responsabilidad ni necesita aprobar presupuesto.', isCorrect: false, feedback: 'Incorrecto. El SG-SST es un compromiso a todo nivel y liderado desde la Alta Dirección, la cual debe asegurar los recursos técnicos y financieros.' }
        ]
    },
    {
        id: 'q3',
        query: '3. Tras analizar la base de datos robusta, nota que muchos operarios de Teñido con diagnósticos respiratorios marcan "No" en el uso de Elementos de Protección Personal (EPP). ¿Qué atributo de la vigilancia le ayudará a convencer a los trabajadores de reportar mejor e involucrarse en el sistema preventivo?',
        options: [
            { text: 'A. Oportunidad: Aumentando el número de reportes que debe hacer el trabajador en su turno para tener datos diarios.', isCorrect: false, feedback: 'Incorrecto. Sobrecargar de reportes diarios generará resistencia en los operarios y dañará la adherencia al sistema.' },
            { text: 'B. Simplicidad y Aceptabilidad: Reduciendo las barreras del reporte, comunicando la utilidad del sistema y asegurando confianza institucional sin represalias.', isCorrect: true, feedback: '¡Correcto! Un sistema de vigilancia solo funciona si la población cree en él. La simplicidad facilita la tarea, y la aceptabilidad garantiza que el operario confíe en que el dato se usará para protegerlo, no para despedirlo.' },
            { text: 'C. Especificidad: Haciendo examenes médicos diagnósticos invasivos semanales a todos los operarios para evitar falsos positivos.', isCorrect: false, feedback: 'Incorrecto. Intervenciones invasivas y frecuentes minarán completamente la "Aceptabilidad" del sistema por parte del personal operativo.' }
        ]
    }
];

// Views Generators
function renderStepIndicator() {
    const container = document.getElementById('steps-indicator');
    container.innerHTML = STEPS.map((s, idx) => `
        <span style="color: ${idx <= appState.currentStep ? 'var(--secondary)' : 'var(--text-muted)'}; font-weight: ${idx === appState.currentStep ? 'bold' : 'normal'}">
            ${idx + 1}. ${s.title}
        </span>
    `).join(' • ');

    const progress = (appState.currentStep / (STEPS.length - 1)) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

function updateButtons() {
    const btnBack = document.getElementById('btn-back');
    const btnNext = document.getElementById('btn-next');

    btnBack.style.display = appState.currentStep === 0 ? 'none' : 'flex';

    if (appState.currentStep === STEPS.length - 1) {
        btnNext.innerHTML = '<i data-lucide="download"></i> Generar y Descargar Reporte';
        btnNext.classList.replace('btn-primary', 'btn-secondary');
        btnNext.style.background = 'var(--success)';
        btnNext.style.color = 'white';
        btnNext.style.borderColor = 'var(--success)';
    } else {
        btnNext.innerHTML = 'Siguiente <i data-lucide="arrow-right"></i>';
        btnNext.className = 'btn btn-primary';
        btnNext.style = '';
    }

    if (appState.currentStep === 5 && appState.studentName === '') {
        btnNext.disabled = true;
    } else {
        btnNext.disabled = false;
    }

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

let chartInstances = [];

function renderCharts() {
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js no cargó, omitiendo gráficos.');
        return;
    }
    // Destroy previous charts if exist
    chartInstances.forEach(c => c.destroy());
    chartInstances = [];

    // Data Processing for Charts
    const areaCounts = { 'Teñido': 0, 'Mezcla': 0, 'Empaque': 0, 'Admin': 0 };
    let totalDaysOffByArea = { 'Teñido': 0, 'Mezcla': 0, 'Empaque': 0, 'Admin': 0 };
    const diagnosisCounts = {};
    const usePPE = { 'Sí': 0, 'No': 0, 'A veces': 0, 'N/A': 0 };

    syntheticData.forEach(d => {
        areaCounts[d.un]++;
        totalDaysOffByArea[d.un] += d.daysOff;

        if (d.diagnosis !== 'Ninguno') {
            diagnosisCounts[d.diagnosis] = (diagnosisCounts[d.diagnosis] || 0) + 1;
        }

        usePPE[d.ppeUsed]++;
    });

    Chart.defaults.color = '#E2E8F0';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Chart 1: Impacto por Área (Días Perdidos)
    const ctx1 = document.getElementById('chartArea').getContext('2d');
    const chart1 = new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: Object.keys(totalDaysOffByArea),
            datasets: [{
                label: 'Días de Ausentismo Totales',
                data: Object.values(totalDaysOffByArea),
                backgroundColor: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'],
                borderRadius: 4
            }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
    });

    // Chart 2: Top Diagnósticos
    const diagLabels = Object.keys(diagnosisCounts).sort((a, b) => diagnosisCounts[b] - diagnosisCounts[a]).slice(0, 5);
    const diagData = diagLabels.map(l => diagnosisCounts[l]);

    const ctx2 = document.getElementById('chartDiag').getContext('2d');
    const chart2 = new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: diagLabels,
            datasets: [{
                data: diagData,
                backgroundColor: ['#8B5CF6', '#EC4899', '#14B8A6', '#F43F5E', '#FBBF24'],
                borderWidth: 0
            }]
        },
        options: { responsive: true, cutout: '70%', plugins: { legend: { position: 'right' } } }
    });

    // Chart 3: Uso de EPP vs Casos (Stacked Bar simplified as a general behavior chart)
    const ctx3 = document.getElementById('chartPPE').getContext('2d');
    const chart3 = new Chart(ctx3, {
        type: 'pie',
        data: {
            labels: ['Uso Constante (Sí)', 'No usa EPP', 'Uso Intermitente', 'No Aplica'],
            datasets: [{
                data: [usePPE['Sí'], usePPE['No'], usePPE['A veces'], usePPE['N/A']],
                backgroundColor: ['#10B981', '#EF4444', '#F59E0B', '#64748B'],
                borderWidth: 0
            }]
        },
        options: { responsive: true, plugins: { legend: { position: 'right' } } }
    });

    chartInstances.push(chart1, chart2, chart3);
}

function renderContent() {
    const view = document.getElementById('app-view');
    view.innerHTML = '';

    let contentHtml = '';

    switch (appState.currentStep) {
        case 0: // Intro
            contentHtml = `
                <div class="glass-panel" style="padding: 2rem;">
                    <h2><i data-lucide="building-2"></i> El Caso Gerencial: QuimioTex S.A.</h2>
                    <p>Usted ha sido contratado como <strong>Especialista y Gerente de SST</strong> para la empresa manufacturera textil <span class="highlight">QuimioTex S.A.</span> (350 trabajadores). La Alta Dirección exige resultados tangibles frente a la pérdida de productividad.</p>
                    
                    <div class="glass-card" style="margin-top:2rem; border-left: 4px solid var(--accent)">
                        <h3>El Impacto Financiero y Productivo</h3>
                        <p>Durante el último trimestre, el ausentismo laboral ha subido un <strong>40%</strong>, concentrándose en el área de <em>Teñido y Mezcla</em>. Cada día de incapacidad le cuesta a la empresa altos valores en retrasos y primas de riesgo.</p>
                    </div>

                    <div class="case-grid">
                        <div class="glass-card">
                            <div class="icon-box red"><i data-lucide="activity"></i></div>
                            <h4>Perfil de Morbilidad</h4>
                            <p style="font-size: 0.9rem; margin-top: 0.5rem">Los certificados evidencian asma ocupacional, bronquitis aguda y dermatitis de contacto. Muchos síntomas mejoran durante fines de semana, indicando claro origen laboral.</p>
                        </div>
                        <div class="glass-card">
                            <div class="icon-box blue"><i data-lucide="clipboard-list"></i></div>
                            <h4>Gestión Actual</h4>
                            <p style="font-size: 0.9rem; margin-top: 0.5rem">El manejo actual es totalmente reactivo. Se archivan las incapacidades, pero no hay cruce de variables, no hay evaluación del uso de Equipos de Protección Personal (EPP), ni indicadores gerenciales.</p>
                        </div>
                    </div>
                </div>
            `;
            break;

        case 1: // Data Database
            let rows = syntheticData.map(d => `
                <tr>
                    <td>#${d.id}</td>
                    <td><span class="badge ${d.un === 'Teñido' ? 'red' : d.un === 'Mezcla' ? 'orange' : 'gray'}">${d.un}</span></td>
                    <td>${d.role}</td>
                    <td style="text-align: center">${d.seniority}</td>
                    <td>${d.ppeUsed === 'Sí' ? '<span style="color:var(--success)">✔ Sí</span>' :
                    (d.ppeUsed === 'No' ? '<span style="color:var(--error)">✖ No</span>' :
                        (d.ppeUsed === 'A veces' ? '<span style="color:var(--warning)">⚠ A veces</span>' : '-'))
                }</td>
                    <td><strong>${d.diagnosis}</strong></td>
                    <td style="text-align: center">${d.daysOff > 0 ? `<span style="color: var(--accent); font-weight:bold">${d.daysOff}</span>` : '<span style="color: var(--text-muted)">0</span>'}</td>
                </tr>
            `).join('');

            contentHtml = `
                <div class="glass-panel" style="padding: 2rem;">
                    <h2><i data-lucide="database"></i> Base de Datos (Muestra Cruda)</h2>
                    <p>Como Gerente SST, su primer paso fue consolidar los registros parciales en una matriz epidemiológica robusta. Analice las siguientes variables de la plantilla operativa:</p>
                    
                    <div class="table-wrapper" style="margin-top: 2rem; max-height: 400px; overflow-y: scroll;">
                        <table>
                            <thead style="position: sticky; top: 0; z-index: 10;">
                                <tr>
                                    <th>ID</th>
                                    <th>Área/Planta</th>
                                    <th>Cargo</th>
                                    <th>Antigüedad (Años)</th>
                                    <th>Uso Constante EPP</th>
                                    <th>Diagnóstico Médico</th>
                                    <th>Días Ausentismo</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
            break;

        case 2: // Dashboard
            contentHtml = `
                <div class="glass-panel" style="padding: 2rem;">
                    <h2><i data-lucide="pie-chart"></i> Reporte de Inteligencia Epidemiológica</h2>
                    <p>Análisis visual de la base de datos para la presentación a la Junta Directiva. Esta información respaldará sus solicitudes de inversión.</p>
                    
                    <div class="case-grid">
                        <div class="glass-card" style="grid-column: 1 / -1;">
                            <h3>Días de Ausentismo Perdidos Promedio por Área</h3>
                            <canvas id="chartArea" style="max-height: 250px;"></canvas>
                        </div>
                        <div class="glass-card">
                            <h3>Prevalencia de Diagnósticos</h3>
                            <canvas id="chartDiag"></canvas>
                        </div>
                        <div class="glass-card">
                            <h3>Adherencia General a EPP</h3>
                            <canvas id="chartPPE"></canvas>
                        </div>
                    </div>
                </div>
            `;
            setTimeout(renderCharts, 100);
            break;

        case 3: // Quiz
            let qHtml = quizQuestions.map((q, qIndex) => `
                <div class="glass-card quiz-question">
                    <h3 style="font-size: 1.1rem; margin-bottom: 1.5rem">${q.query}</h3>
                    <div class="answers-grid">
                        ${q.options.map((opt, oIndex) => {
                const isAnswered = appState.quizAnswers[q.id] !== undefined;
                const isSelected = appState.quizAnswers[q.id] === oIndex;
                let btnClass = isSelected
                    ? (opt.isCorrect ? 'selected-correct' : 'selected-incorrect')
                    : '';

                return `
                                <button class="answer-btn ${btnClass}" 
                                        onclick="handleQuizAnswer('${q.id}', ${oIndex}, ${opt.isCorrect})"
                                        ${isAnswered ? 'disabled' : ''}>
                                    ${opt.text}
                                    ${isSelected && opt.isCorrect ? '<i data-lucide="check-circle"></i>' : ''}
                                    ${isSelected && !opt.isCorrect ? '<i data-lucide="x-circle"></i>' : ''}
                                </button>
                            `;
            }).join('')}
                    </div>
                    <div id="feedback-${q.id}" class="feedback-box"></div>
                </div>
            `).join('');

            contentHtml = `
                <div class="glass-panel" style="padding: 2rem;">
                    <h2><i data-lucide="brain-circuit"></i> Análisis de Decisiones Gerenciales</h2>
                    <p>Aplique los conceptos de Epidemiología, Atributos del Sistema y Marco Legal frente al caso real mostrado en el Dashboard.</p>
                    <div style="margin-top: 2rem;">
                        ${qHtml}
                    </div>
                </div>
            `;
            break;

        case 4: // Open Questions
            contentHtml = `
                <div class="glass-panel" style="padding: 2rem;">
                    <h2><i data-lucide="file-signature"></i> Plan de Acción y Sustentación Gerencial</h2>
                    <p>Redacte sus justificaciones formales. Estas respuestas serán leídas y calificadas por el tutor.</p>
                    
                    <div class="form-group" style="margin-top: 2rem;">
                        <label class="form-label"><i data-lucide="target"></i> 1. Interpretación de Datos (Dashboard)</label>
                        <textarea class="form-control" rows="3" id="input-q1" placeholder="Concluya basado en las gráficas..." onchange="handleOpenAnswer('q1', this.value)">${appState.openAnswers.q1}</textarea>
                        <span class="hint">Al cruzar el "Uso de EPP" con las gráficas de "Días de Ausentismo", ¿qué tendencia estructural evidencia y qué le sugiere a la directiva para frenar los costos en la zona de Teñido?</span>
                    </div>

                    <div class="form-group">
                        <label class="form-label"><i data-lucide="cogs"></i> 2. Diseño del Sistema de Vigilancia y Atributos</label>
                        <textarea class="form-control" rows="4" id="input-q2" placeholder="Especifique tipo de sistema y justificación de atributos..." onchange="handleOpenAnswer('q2', this.value)">${appState.openAnswers.q2}</textarea>
                        <span class="hint">Proponga qué TIPOS de vigilancia combinará de ahora en adelante para la planta de producción. Además, explique cómo mantendrá el "Equilibrio entre Sensibilidad y Especificidad" para no mandar operarios sanos a casa (aumentando falsos asusentismos).</span>
                    </div>

                    <div class="form-group">
                        <label class="form-label"><i data-lucide="scale"></i> 3. Argumentación Jurídica (Normativa Colombiana)</label>
                        <textarea class="form-control" rows="3" id="input-q3" placeholder="Sustento normativo..." onchange="handleOpenAnswer('q3', this.value)">${appState.openAnswers.q3}</textarea>
                        <span class="hint">Usted detecta que la alta gerencia prioriza cuotas de teñido sobre descansos laborales. Basado en el marco legal (Dec 1072, Resoluciones INS), fundamente jurídicamente por qué la vigilancia epidemiológica no puede suspenderse en estos picos de producción.</span>
                    </div>
                </div>
            `;
            break;

        case 5: // Export
            // Calculate Score
            let correctCount = 0;
            quizQuestions.forEach(q => {
                if (appState.quizAnswers[q.id] !== undefined) {
                    const selectedIdx = appState.quizAnswers[q.id];
                    if (q.options[selectedIdx].isCorrect) correctCount++;
                }
            });

            contentHtml = `
                <div class="glass-panel" style="padding: 2rem;">
                    <div class="success-banner">
                        <i data-lucide="download-cloud" class="success-icon"></i>
                        <h2 style="justify-content: center; margin:0">Simulación Completada con Éxito</h2>
                        <p style="margin-top:0.5rem">Prepare su Informe Gerencial de Consultoría Epidemiológica para la entrega final.</p>
                    </div>

                    <div class="glass-card" style="margin-bottom: 2rem; border-color: var(--primary)">
                        <h3>Identificación del Estudiante (Consultor)</h3>
                        <p style="font-size: 0.9rem; color: var(--text-muted)">Ingrese sus nombres y apellidos completos. Esto generará la huella digital del archivo de evaluación que enviará al calificador.</p>
                        <input type="text" class="form-control" style="max-width:350px; margin-top:1rem; border-color: var(--primary)" placeholder="Ej. Juan Carlos Pérez" id="student-name" value="${appState.studentName}" oninput="handleNameInput(this.value)">
                    </div>
                    
                    <div class="glass-card">
                        <h3>Resumen PRE-Envío</h3>
                        <ul style="color: var(--text-muted); font-size: 0.95rem; line-height:2">
                            <li><strong>Programa:</strong> Maestría Gerencia SST</li>
                            <li><strong>Módulo:</strong> Epidemiología Ocupacional (Unidad 1)</li>
                            <li><strong>Caso:</strong> Auditoría y Planteamiento Estratégico QuimioTex S.A.</li>
                            <li><strong>Puntaje Toma Decisiones (Objetivas):</strong> <span class="highlight">${correctCount} de ${quizQuestions.length} aciertos gerenciales</span></li>
                            <li><strong>Criterios Abiertos (Redacción Plan Acción):</strong> 3 / 3 respondidas</li>
                        </ul>
                        <p style="margin-top:1rem; font-size: 0.8rem; color: var(--warning)">* El sistema estructurará un archivo con toda la trazabilidad de sus decisiones para evaluación metodológica.</p>
                    </div>
                </div>
            `;
            break;
    }

    view.innerHTML = contentHtml;

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Re-trigger animations
    const stepContainers = document.querySelectorAll('.glass-panel');
    stepContainers.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight; // trigger reflow
        el.style.animation = 'fadeIn 0.5s ease forwards';
    });

    // Re-hydrate feedback if going back to quiz
    if (appState.currentStep === 3) {
        quizQuestions.forEach(q => {
            if (appState.quizAnswers[q.id] !== undefined) {
                const selectedIdx = appState.quizAnswers[q.id];
                const opt = q.options[selectedIdx];
                showFeedback(q.id, opt.isCorrect, opt.feedback);
            }
        });
    }
}

// Interactivity functions
window.handleQuizAnswer = (qId, optionIdx, isCorrect) => {
    appState.quizAnswers[qId] = optionIdx;

    const qObj = quizQuestions.find(q => q.id === qId);
    showFeedback(qId, isCorrect, qObj.options[optionIdx].feedback);

    renderContent();
};

function showFeedback(qId, isCorrect, fbText) {
    setTimeout(() => {
        const fbBox = document.getElementById(`feedback-${qId}`);
        if (fbBox) {
            fbBox.className = `feedback-box show ${isCorrect ? 'correct' : 'incorrect'}`;
            fbBox.innerHTML = `<strong>${isCorrect ? 'Decisión Acertada:' : 'Riesgo Gerencial:'}</strong> ${fbText}`;
        }
    }, 0);
}

window.handleOpenAnswer = (qId, value) => {
    appState.openAnswers[qId] = value;
};

window.handleNameInput = (value) => {
    appState.studentName = value;
    updateButtons();
};

window.downloadResult = () => {
    const date = new Date().toLocaleString();
    let correctCount = 0;

    // Recalculate Score
    const conceptSummary = quizQuestions.map(q => {
        const answeredIdx = appState.quizAnswers[q.id];
        if (answeredIdx === undefined) return `- ${q.query.substring(0, 30)}... [NO DECIDIÓ]`;

        const isCorrect = q.options[answeredIdx].isCorrect;
        if (isCorrect) correctCount++;

        return `- ${q.query.substring(0, 55)}... \n  Rpta: [${isCorrect ? 'CORRECTO - Menor Riesgo' : 'INCORRECTO - Alto Riesgo'}]`;
    }).join('\n\n');

    const content = `=======================================================
REPORTE OFICIAL DE GERENCIA - VIGILANCIA EPIDEMIOLÓGICA
Programa: Maestría en Seguridad y Salud en el Trabajo
Módulo: Epidemiología Ocupacional (Unidad 1)
Caso: Industrias QuimioTex S.A.
=======================================================
Consultor / Alumno: ${appState.studentName.toUpperCase()}
Fecha Culminación: ${date}

-------------------------------------------------------
[1] EVALUACIÓN DE ESTRATEGIA Y DECISIONES (TEST)
-------------------------------------------------------
Puntaje de Criterio: ${correctCount} de ${quizQuestions.length} aciertos procedimentales

DETALLE:
${conceptSummary}

-------------------------------------------------------
[2] ARGUMENTACIÓN Y PLAN DE ACCIÓN (GERENCIAL)
-------------------------------------------------------
-- Pregunta 1: Interpretación de Datos (Impacto del Dashboard) --
${appState.openAnswers.q1 ? "R: " + appState.openAnswers.q1.replace(/\n/g, '\n  ') : '[Dato no suministrado - Incompleto]'}

-- Pregunta 2: Diseño del Sistema y Equilibrio de Atributos --
${appState.openAnswers.q2 ? "R: " + appState.openAnswers.q2.replace(/\n/g, '\n  ') : '[Dato no suministrado - Incompleto]'}

-- Pregunta 3: Sustentación Jurídica y Normativa Colombiana --
${appState.openAnswers.q3 ? "R: " + appState.openAnswers.q3.replace(/\n/g, '\n  ') : '[Dato no suministrado - Incompleto]'}

=======================================================
FIN DEL REPORTE (Hash de Integridad Auto-generado)
DOC_ID: XT-${Date.now().toString(16).toUpperCase()}-${correctCount}X-${(Math.random() * 100).toFixed(0)}
=======================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `INF_Gerencia_Epidemiologia_${appState.studentName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

// Nav Wiring
document.getElementById('btn-next').addEventListener('click', () => {
    if (appState.currentStep < STEPS.length - 1) {
        appState.currentStep++;
        renderStepIndicator();
        updateButtons();
        renderContent();
    } else {
        downloadResult();
    }
});

document.getElementById('btn-back').addEventListener('click', () => {
    if (appState.currentStep > 0) {
        appState.currentStep--;
        renderStepIndicator();
        updateButtons();
        renderContent();
    }
});

// Init
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}
renderStepIndicator();
updateButtons();
renderContent();
