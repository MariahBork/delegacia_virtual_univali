// Dados dos fluxos de denúncia
const flows = {
    'acidente-transito': {
        title: 'Acidente de Trânsito sem Vítima',
        steps: [
            {
                title: 'Selecionar um fato ocorrido',
                fields: [
                    {
                        type: 'select',
                        label: 'Selecionar um fato ocorrido',
                        name: 'fato-ocorrido',
                        required: true,
                        options: [
                            { value: '', text: 'Selecione...' },
                            { value: 'acidente-transito', text: 'ACIDENTE DE TRÂNSITO SEM VÍTIMA', description: 'Acidente envolvendo veículo automotor sem vítima.' },
                            { value: 'ameaca', text: 'AMEAÇA, CALÚNIA, INJÚRIA OU DIFAMAÇÃO', description: 'Registro destinado a Ameaça, Calúnia, Injúria ou Difamação.' },
                            { value: 'crime-agronegocio', text: 'CRIME CONTRA O AGRONEGÓCIO', description: 'Considera-se crime contra o agronegócio a ocorrência relacionada diretamente à agricultura ou à pecuária.' },
                            { value: 'dano', text: 'DANO', description: 'Apenas para registro de ocorrência de dano provocado por fenômenos naturais.' }
                        ]
                    }
                ]
            },
            {
                title: 'Insira a data e hora do fato',
                fields: [
                    {
                        type: 'date',
                        label: 'Data do Fato',
                        name: 'data-fato',
                        required: true,
                        checkbox: 'Data aproximada'
                    },
                    {
                        type: 'time',
                        label: 'Hora do Fato',
                        name: 'hora-fato',
                        required: true,
                        checkbox: 'Hora aproximada'
                    }
                ]
            },
            {
                title: 'Local do Fato',
                fields: [
                    {
                        type: 'select',
                        label: 'Tipo de local',
                        name: 'tipo-local',
                        required: true,
                        options: [
                            { value: '', text: 'Selecione...' },
                            { value: 'via-publica', text: 'Via Pública' },
                            { value: 'residencia', text: 'Residência' },
                            { value: 'comercio', text: 'Comércio' },
                            { value: 'outros', text: 'Outros' }
                        ]
                    },
                    {
                        type: 'text',
                        label: 'Logradouro',
                        name: 'logradouro',
                        required: true,
                        placeholder: 'Ex: Avenida Brasil'
                    },
                    {
                        type: 'text',
                        label: 'Número',
                        name: 'numero',
                        required: true,
                        placeholder: 'Ex: 1500'
                    },
                    {
                        type: 'text',
                        label: 'Bairro',
                        name: 'bairro',
                        required: true,
                        placeholder: 'Ex: Centro'
                    },
                    {
                        type: 'text',
                        label: 'Cidade',
                        name: 'cidade',
                        required: true,
                        placeholder: 'Ex: Balneário Camboriú - SC'
                    },
                    {
                        type: 'text',
                        label: 'CEP',
                        name: 'cep',
                        required: true,
                        placeholder: 'Ex: 88330-045'
                    },
                    {
                        type: 'text',
                        label: 'Complemento',
                        name: 'complemento',
                        placeholder: 'Ex: casa, apartamento'
                    },
                    {
                        type: 'text',
                        label: 'Ponto de Referência',
                        name: 'ponto-referencia',
                        placeholder: 'Ex: próximo ao mercado'
                    }
                ]
            },
            {
                title: 'Envolvidos',
                fields: [
                    {
                        type: 'text',
                        label: 'Nome completo',
                        name: 'nome-envolvido',
                        required: true,
                        placeholder: 'Nome do envolvido'
                    },
                    {
                        type: 'text',
                        label: 'CPF',
                        name: 'cpf-envolvido',
                        placeholder: '000.000.000-00'
                    },
                    {
                        type: 'text',
                        label: 'Telefone',
                        name: 'telefone-envolvido',
                        placeholder: '(00) 00000-0000'
                    }
                ]
            },
            {
                title: 'Veículos Envolvidos',
                fields: [
                    {
                        type: 'text',
                        label: 'Placa do veículo',
                        name: 'placa-veiculo',
                        required: true,
                        placeholder: 'XXX-0000'
                    },
                    {
                        type: 'text',
                        label: 'Marca/Modelo',
                        name: 'marca-modelo',
                        required: true,
                        placeholder: 'Ex: Fiat Uno'
                    },
                    {
                        type: 'text',
                        label: 'Ano',
                        name: 'ano-veiculo',
                        placeholder: 'Ex: 2020'
                    },
                    {
                        type: 'text',
                        label: 'Cor',
                        name: 'cor-veiculo',
                        placeholder: 'Ex: Branco'
                    }
                ]
            },
            {
                title: 'Relato do Fato',
                fields: [
                    {
                        type: 'textarea',
                        label: 'Descreva o ocorrido',
                        name: 'relato-fato',
                        required: true,
                        placeholder: 'Descreva detalhadamente como aconteceu o acidente...',
                        rows: 6
                    }
                ]
            }
        ]
    },
    'ameaca': {
        title: 'Ameaça, Calúnia, Injúria ou Difamação',
        steps: [
            {
                title: 'Tipo de Ocorrência',
                fields: [
                    {
                        type: 'select',
                        label: 'Selecione o tipo',
                        name: 'tipo-ocorrencia',
                        required: true,
                        options: [
                            { value: '', text: 'Selecione...' },
                            { value: 'ameaca', text: 'Ameaça' },
                            { value: 'calunia', text: 'Calúnia' },
                            { value: 'injuria', text: 'Injúria' },
                            { value: 'difamacao', text: 'Difamação' }
                        ]
                    }
                ]
            },
            {
                title: 'Data e Hora',
                fields: [
                    {
                        type: 'date',
                        label: 'Data da ocorrência',
                        name: 'data-ocorrencia',
                        required: true,
                        checkbox: 'Data aproximada'
                    },
                    {
                        type: 'time',
                        label: 'Hora da ocorrência',
                        name: 'hora-ocorrencia',
                        required: true,
                        checkbox: 'Hora aproximada'
                    }
                ]
            },
            {
                title: 'Dados do Autor',
                fields: [
                    {
                        type: 'text',
                        label: 'Nome do autor',
                        name: 'nome-autor',
                        required: true,
                        placeholder: 'Nome completo do autor'
                    },
                    {
                        type: 'text',
                        label: 'Apelido/Conhecido por',
                        name: 'apelido-autor',
                        placeholder: 'Como é conhecido'
                    },
                    {
                        type: 'text',
                        label: 'Endereço do autor',
                        name: 'endereco-autor',
                        placeholder: 'Endereço completo'
                    },
                    {
                        type: 'text',
                        label: 'Telefone do autor',
                        name: 'telefone-autor',
                        placeholder: '(00) 00000-0000'
                    }
                ]
            },
            {
                title: 'Relato Detalhado',
                fields: [
                    {
                        type: 'textarea',
                        label: 'Descreva o que aconteceu',
                        name: 'relato-ameaca',
                        required: true,
                        placeholder: 'Descreva detalhadamente a ameaça, calúnia, injúria ou difamação sofrida...',
                        rows: 6
                    }
                ]
            }
        ]
    }
};

// Estado da aplicação
let currentFlow = null;
let currentStep = 0;
let formData = {};

// Função para iniciar um fluxo
function startFlow(flowType) {
    currentFlow = flowType;
    currentStep = 0;
    formData = {};
    
    renderFlowPage();
}

// Função para renderizar a página do fluxo
function renderFlowPage() {
    const flow = flows[currentFlow];
    
    if (currentStep === flow.steps.length) {
        renderSummaryPage();
        return;
    }
    
    const html = `
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${flow.title} - Delegacia Virtual</title>
            <link rel="stylesheet" href="style.css">
        </head>
        <body>
            <div class="container">
                <div class="flow-container">
                    <div class="flow-header">
                        <h2>${flow.title}</h2>
                    </div>
                    
                    <div class="flow-steps">
                        ${flow.steps.map((step, index) => `
                            <div class="step ${index === currentStep ? 'active' : ''}">
                                ${index + 1}. ${step.title}
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="flow-content">
                        ${renderStepFields(flow.steps[currentStep])}
                    </div>
                    
                    <div class="flow-navigation">
                        ${currentStep > 0 ? 
                            '<button class="btn btn-prev" onclick="previousStep()">Etapa anterior</button>' : 
                            '<button class="btn btn-prev" onclick="goToHome()">Voltar</button>'
                        }
                        <button class="btn btn-next" onclick="nextStep()">Próxima etapa</button>
                    </div>
                </div>
            </div>
            
            <script>
                ${getInlineScript()}
            </script>
        </body>
        </html>
    `;
    
    document.documentElement.innerHTML = html;
}

// Função para renderizar os campos de uma etapa
function renderStepFields(step) {
    let fieldsHtml = '';
    
    step.fields.forEach(field => {
        fieldsHtml += '<div class="form-group">';
        fieldsHtml += `<label>${field.label}${field.required ? ' *' : ''}</label>`;
        
        switch(field.type) {
            case 'select':
                fieldsHtml += `<select name="${field.name}" ${field.required ? 'required' : ''}>`;
                field.options.forEach(option => {
                    const selected = formData[field.name] === option.value ? 'selected' : '';
                    fieldsHtml += `<option value="${option.value}" ${selected}>${option.text}</option>`;
                });
                fieldsHtml += '</select>';
                break;
                
            case 'date':
                fieldsHtml += `<input type="date" name="${field.name}" value="${formData[field.name] || ''}" ${field.required ? 'required' : ''}>`;
                if (field.checkbox) {
                    fieldsHtml += `<div class="checkbox-group">
                        <input type="checkbox" name="${field.name}-aproximada" ${formData[field.name + '-aproximada'] ? 'checked' : ''}>
                        <label>${field.checkbox}</label>
                    </div>`;
                }
                break;
                
            case 'time':
                fieldsHtml += `<input type="time" name="${field.name}" value="${formData[field.name] || ''}" ${field.required ? 'required' : ''}>`;
                if (field.checkbox) {
                    fieldsHtml += `<div class="checkbox-group">
                        <input type="checkbox" name="${field.name}-aproximada" ${formData[field.name + '-aproximada'] ? 'checked' : ''}>
                        <label>${field.checkbox}</label>
                    </div>`;
                }
                break;
                
            case 'textarea':
                fieldsHtml += `<textarea name="${field.name}" rows="${field.rows || 4}" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>${formData[field.name] || ''}</textarea>`;
                break;
                
            default:
                fieldsHtml += `<input type="text" name="${field.name}" value="${formData[field.name] || ''}" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>`;
        }
        
        fieldsHtml += '</div>';
    });
    
    return fieldsHtml;
}

// Função para renderizar a página de resumo
function renderSummaryPage() {
    const flow = flows[currentFlow];
    
    const html = `
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${flow.title} - Confirmação</title>
            <link rel="stylesheet" href="style.css">
        </head>
        <body>
            <div class="container">
                <div class="flow-container">
                    <div class="flow-header">
                        <h2>${flow.title}</h2>
                    </div>
                    
                    <div class="flow-steps">
                        ${flow.steps.map((step, index) => `
                            <div class="step ${index === currentStep ? 'active' : ''}">
                                ${index + 1}. ${step.title}
                            </div>
                        `).join('')}
                        <div class="step active">7. Confirmação</div>
                    </div>
                    
                    <div class="flow-content">
                        <h2>Confirme os dados da denúncia</h2>
                        
                        ${flow.steps.map((step, stepIndex) => `
                            <div class="summary-section">
                                <h3>${step.title}</h3>
                                ${step.fields.map(field => `
                                    <div class="summary-item">
                                        <div class="summary-label">${field.label}:</div>
                                        <div class="summary-value">${formData[field.name] || 'Não informado'}</div>
                                    </div>
                                `).join('')}
                            </div>
                        `).join('')}
                        
                        <button class="btn btn-submit" onclick="submitDenuncia()">Enviar Denúncia</button>
                    </div>
                    
                    <div class="flow-navigation">
                        <button class="btn btn-prev" onclick="previousStep()">Etapa anterior</button>
                        <div></div>
                    </div>
                </div>
            </div>
            
            <script>
                ${getInlineScript()}
            </script>
        </body>
        </html>
    `;
    
    document.documentElement.innerHTML = html;
}

// Funções de navegação
function nextStep() {
    const flow = flows[currentFlow];
    const step = flow.steps[currentStep];
    
    // Salvar dados do formulário
    step.fields.forEach(field => {
        const element = document.querySelector(`[name="${field.name}"]`);
        if (element) {
            formData[field.name] = element.value;
            
            // Salvar checkbox de data/hora aproximada
            if (field.checkbox) {
                const checkbox = document.querySelector(`[name="${field.name}-aproximada"]`);
                if (checkbox) {
                    formData[field.name + '-aproximada'] = checkbox.checked;
                }
            }
        }
    });
    
    if (currentStep < flow.steps.length) {
        currentStep++;
        renderFlowPage();
    }
}

function previousStep() {
    if (currentStep > 0) {
        currentStep--;
        renderFlowPage();
    }
}

function goToHome() {
    window.location.href = 'index.html';
}

// Função para submeter a denúncia
function submitDenuncia() {
    const protocolo = 'DEN' + Date.now().toString().slice(-8);
    
    const html = `
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Denúncia Registrada</title>
            <link rel="stylesheet" href="style.css">
        </head>
        <body>
            <div class="container">
                <div class="flow-container">
                    <div class="flow-content">
                        <div class="success-message">
                            <div class="icon">✅</div>
                            <h2>Denúncia Registrada com Sucesso!</h2>
                            <p>Sua denúncia foi registrada e será analisada pelas autoridades competentes.</p>
                            <div class="protocol-number">
                                Protocolo: ${protocolo}
                            </div>
                            <p style="margin-top: 20px;">
                                Guarde este número para acompanhar o andamento da sua denúncia.
                            </p>
                            <button class="btn btn-next" onclick="goToHome()" style="margin-top: 30px;">
                                Nova Denúncia
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <script>
                ${getInlineScript()}
            </script>
        </body>
        </html>
    `;
    
    document.documentElement.innerHTML = html;
}

// Função para obter o script inline necessário
function getInlineScript() {
    return `
        function nextStep() { parent.nextStep(); }
        function previousStep() { parent.previousStep(); }
        function goToHome() { parent.goToHome(); }
        function submitDenuncia() { parent.submitDenuncia(); }
    `;
}