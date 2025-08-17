document.addEventListener('DOMContentLoaded', () => {
    const examForm = document.getElementById('exam-form');
    const examDataSection = document.querySelector('.exam-data');
    const resultsSection = document.getElementById('results-section');
    const resultsOutput = document.getElementById('results-output');
    let db = {};

    // 1. Carregar o banco de dados JSON
    fetch('database.json')
        .then(response => response.json())
        .then(data => {
            db = data;
            // 2. Gerar campos de exame dinamicamente
            generateExamFields();
        })
        .catch(error => {
            console.error('Erro ao carregar o banco de dados:', error);
            examDataSection.innerHTML = '<p>Erro ao carregar os exames. Tente recarregar a página.</p>';
        });

    function generateExamFields() {
        let fieldsHtml = '';
        for (const category in db) {
            fieldsHtml += `<h3>${formatCategoryName(category)}</h3>`;
            for (const examKey in db[category]) {
                const exam = db[category][examKey];
                fieldsHtml += `
                    <div class="form-group">
                        <label for="${examKey}">${exam.nome} (${exam.unidade})</label>
                        <input type="number" id="${examKey}" name="${examKey}" step="any">
                    </div>
                `;
            }
        }
        examDataSection.innerHTML += fieldsHtml;
    }

    function formatCategoryName(key) {
        const names = {
            hemograma: 'Hemograma Completo',
            funcao_renal: 'Função Renal',
            perfil_hepatico: 'Perfil Hepático',
            eletrolitos: 'Eletrólitos'
        };
        return names[key] || key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    // 3. Lidar com a submissão do formulário
    examForm.addEventListener('submit', (e) => {
        e.preventDefault();
        analyzeResults();
    });

    function analyzeResults() {
        const formData = new FormData(examForm);
        const patientData = {
            sexo: formData.get('sexo'),
            faixaEtaria: formData.get('faixa-etaria')
        };

        resultsOutput.innerHTML = '';
        let hasAlterations = false;

        for (const category in db) {
            for (const examKey in db[category]) {
                const examValue = formData.get(examKey);
                if (examValue === '' || examValue === null) continue;

                const value = parseFloat(examValue);
                const examInfo = db[category][examKey];
                const ref = getReference(examInfo.referencia, patientData);

                if (!ref) continue;

                let analysis = '';
                if (value < ref[0]) {
                    analysis = getAlterationDetails(examInfo.alteracoes.baixa, value, ref);
                } else if (value > ref[1]) {
                    analysis = getAlterationDetails(examInfo.alteracoes.alta, value, ref);
                }

                if (analysis) {
                    hasAlterations = true;
                    resultsOutput.innerHTML += `
                        <div class="result-item ${analysis.level}">
                            <div class="result-header">${examInfo.nome} - Alterado</div>
                            <div class="result-details">
                                <p><strong>Valor Inserido:</strong> ${value} ${examInfo.unidade}</p>
                                <p><strong>Valor de Referência:</strong> ${ref[0]} - ${ref[1]} ${examInfo.unidade}</p>
                                <p><strong>Nível:</strong> ${analysis.condition}</p>
                                <p><strong>Causa Provável:</strong> ${analysis.cause}</p>
                            </div>
                        </div>
                    `;
                }
            }
        }

        if (!hasAlterations) {
            resultsOutput.innerHTML = '<p>Nenhuma alteração significativa encontrada nos exames preenchidos.</p>';
        }

        resultsSection.classList.remove('hidden');
    }

    function getReference(references, patient) {
        if (references.todos) return references.todos;

        if (patient.faixaEtaria === 'crianca' && references.crianca) {
            return references.crianca;
        } else if (patient.faixaEtaria !== 'crianca' && (references.adulto || references.homem)) {
            if (patient.sexo === 'homem' && references.homem) return references.homem;
            if (patient.sexo === 'mulher' && references.mulher) return references.mulher;
            return references.adulto; // Fallback para adulto geral
        }
        return null;
    }

    function getAlterationDetails(alteration, value, ref) {
        if (!alteration) return null;

        // Lógica simples para determinar o nível (pode ser aprimorada)
        const deviation = Math.abs(value - (value < ref[0] ? ref[0] : ref[1])) / (ref[1] - ref[0]);
        let level = 'mild';
        if (deviation > 0.5) level = 'critical';
        else if (deviation > 0.2) level = 'moderate';

        return {
            level: level,
            condition: alteration[level.replace('mild', 'leve').replace('moderate', 'moderada').replace('critical', 'critica')] || 'Alteração detectada',
            cause: alteration.causa
        };
    }
});
