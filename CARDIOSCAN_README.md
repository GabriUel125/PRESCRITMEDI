# 🫀 CardioScan AI - Leitor de ECG e Ecocardiograma

## 📋 Visão Geral

O **CardioScan AI** é uma ferramenta inteligente integrada ao PRESCRITMEDI-BETA que permite a análise automática de exames cardíacos (ECG e Ecocardiograma) através de upload de imagens ou captura via câmera.

## 🚀 Funcionalidades

### ✅ Recursos Implementados

- **Upload de Imagens**: Suporte para JPG, PNG, PDF
- **Captura via Câmera**: Captura direta com ajustes
- **Análise de ECG**: Interpretação automática de traçados
- **Análise de ECO**: Leitura de ecocardiogramas
- **Dados Clínicos**: Campos opcionais para contexto
- **Resultados Estruturados**: Interpretação, diagnósticos e recomendações
- **Sistema de Urgência**: Classificação automática (baixa/moderada/crítica)
- **Alertas Médicos**: Detecção de condições críticas
- **Histórico**: Integração com sistema de atividades

### 🔍 Parâmetros Analisados

#### ECG (Eletrocardiograma)
- **Ritmo**: Sinusal, fibrilação, flutter, extrassístoles
- **Frequência Cardíaca**: Bradicardia, normal, taquicardia
- **Eixo Cardíaco**: Normal, desviado à esquerda/direita
- **Intervalos**: PR, QRS, QT
- **Segmento ST**: Supradesnivelado, infradesnivelado, isoeletrico
- **Onda T**: Normal, invertida, apiculada

#### ECO (Ecocardiograma)
- **FEVE**: Fração de Ejeção do Ventrículo Esquerdo
- **Hipocinesia/Acinesia**: Localização e extensão
- **Dilatação de Câmaras**: AE, VE, VD
- **Valvulopatias**: Insuficiência, estenose, regurgitações
- **Derrame Pericárdico**: Presença e quantidade
- **Pressão Pulmonar**: Valores e classificação

## 🚨 Alertas Automáticos

### ECG
- **IAM**: Supradesnível de ST em derivações específicas
- **Hipercalemia**: Onda T picuda + QRS largo
- **Bloqueios**: BAV, BRE, BRD
- **Pericardite**: ST difuso + PR baixo
- **FA/Flutter**: Ausência de onda P

### ECO
- **Insuficiência Cardíaca**: FEVE reduzida
- **Valvulopatias Graves**: Estenose/insuficiência significativa
- **Tamponamento**: Derrame + colapso
- **Hipertensão Pulmonar**: Pressão sistólica > 35mmHg

## 🛠️ Como Usar

### 1. Acesso
- Navegue para `/cardioscan` no PRESCRITMEDI-BETA
- Ou clique em "CardioScan AI" no dashboard

### 2. Upload do Exame
- **Upload**: Clique em "Upload" e selecione a imagem
- **Câmera**: Clique em "Câmera" para captura direta
- **Tipos Suportados**: JPG, PNG, PDF

### 3. Configuração
- Selecione o tipo de exame (ECG ou ECO)
- Preencha dados clínicos opcionais:
  - Idade
  - Gênero
  - Sintomas
  - Pressão arterial
  - Frequência cardíaca

### 4. Análise
- Clique em "Analisar Exame"
- Aguarde o processamento (3-5 segundos)
- Visualize os resultados

### 5. Resultados
- **Interpretação**: Análise detalhada em linguagem médica
- **Diagnósticos**: Lista de possíveis diagnósticos
- **Recomendações**: Condutas clínicas sugeridas
- **Urgência**: Classificação de gravidade
- **Alertas**: Condições que requerem atenção imediata

## 🔧 Arquitetura Técnica

### Frontend
- **Framework**: Next.js 15 + React 19
- **UI**: Tailwind CSS + Radix UI
- **Estado**: React Hooks
- **Upload**: FormData API
- **Câmera**: MediaDevices API

### Backend
- **API Route**: `/api/cardioscan`
- **Autenticação**: NextAuth
- **Banco**: Prisma + SQLite
- **Processamento**: Simulação de IA (preparado para integração real)

### Estrutura de Arquivos
```
app/
├── cardioscan/
│   ├── page.tsx          # Página principal
│   └── loading.tsx       # Loading state
└── api/
    └── cardioscan/
        └── route.ts      # API de processamento
```

## 🔮 Próximos Passos

### Integração com IA Real
- **OCR**: Tesseract para leitura de texto
- **Visão Computacional**: OpenCV para análise de traçados
- **Machine Learning**: TensorFlow para classificação
- **Modelos Pré-treinados**: MIT-BIH Database para ECG

### Melhorias Planejadas
- **Análise de Vídeo**: Modo M para ECO
- **Comparação Temporal**: Evolução de exames
- **Relatórios PDF**: Geração automática
- **Integração PACS**: Conectividade com sistemas hospitalares
- **Mobile App**: Versão nativa para iOS/Android

## ⚠️ Avisos Importantes

### Limitações Atuais
- **Simulação**: Análise atual é simulada (demonstração)
- **Precisão**: Não substitui avaliação médica profissional
- **Validação**: Requer validação clínica em ambiente real

### Uso Responsável
- **Complementar**: Use como ferramenta auxiliar
- **Validação**: Sempre confirme com avaliação clínica
- **Responsabilidade**: Médico mantém responsabilidade final
- **Emergências**: Em casos críticos, priorize atendimento imediato

## 📊 Métricas de Uso

### Integração com Sistema
- **Atividades**: Registra uso no histórico do usuário
- **Analytics**: Preparado para métricas de utilização
- **Feedback**: Sistema de avaliação de resultados

### Performance
- **Tempo de Resposta**: < 5 segundos
- **Suporte de Arquivos**: Até 10MB
- **Formatos**: JPG, PNG, PDF
- **Responsivo**: Mobile-first design

## 🔐 Segurança

### Dados
- **Upload Seguro**: Validação de tipos de arquivo
- **Processamento Local**: Dados não saem do servidor
- **Autenticação**: Requer login no sistema
- **Privacidade**: Conforme LGPD

### Backup
- **Resultados**: Não são armazenados permanentemente
- **Imagens**: Processamento temporário
- **Logs**: Apenas atividades de uso

---

**Desenvolvido com ❤️ para a comunidade médica**

*Versão: 1.0.0 | PRESCRITMEDI-BETA* 