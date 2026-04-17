var ARTEWORK_KB = [
  {
    "id": "overview",
    "keywords": [
      "artework",
      "framework",
      "fluig",
      "o que é",
      "features",
      "funcionalidades",
      "visão geral",
      "introdução",
      "começar",
      "início",
      "sobre"
    ],
    "content": "# Artework Framework v0.5.0\nFramework de desenvolvimento Fluig da Artefato Digital Sistemas.\n\n## Features\n- Automação de campos em formulários por regras pré-definidas\n- Manipulação de campos nos módulos BPM, ECM e WCM do TOTVS Fluig\n- Exibição gráfica de cada fase do workflow no formulário\n- Gestão simplificada de tabelas pai-filho\n- Customização de ações por atividade de workflow e estado do formulário (ADD, MOD, VIEW)\n- Formatação de campos em modo VIEW\n\n## Estrutura\nO framework é distribuído como widget Fluig. Após deploy, os arquivos ficam em:\n- CSS: /artework/resources/css/0.5.0/artework.all.min.css\n- JS: /artework/resources/js/0.5.0/artework.all.min.js\n\n## Plugins jQuery disponíveis\n$.fn.artetext, $.fn.arteradio, $.fn.artezoom, $.fn.artenumber, $.fn.artecheck, $.fn.artedate, $.fn.artetable\n\n## Prototypes\n- Number.prototype.arteToString(options) — número → string formatada BR\n- String.prototype.arteToNumber — string BR → número\n- String.prototype.arteToDate(options) — string → objeto Date"
  },
  {
    "id": "init",
    "keywords": [
      "inicializar",
      "inicialização",
      "new artework",
      "instanciar",
      "construtor",
      "artework(",
      "parâmetros",
      "states",
      "fields",
      "tables",
      "options",
      "configurar"
    ],
    "content": "# Inicialização — new Artework(formName, states, fields, tables, options)\n\n## Parâmetros\n1. formName (String) — nome ou seletor jQuery do formulário\n2. states (Array|null) — estados do workflow (null para ECM/WCM)\n3. fields (Array) — configuração dos campos\n4. tables (Array|null) — tabelas pai-filho (null para WCM)\n5. options (Object) — opções de configuração\n\n## Exemplo Mínimo\n```javascript\nfunction arteworkFormInit() {\n  window.awForm = new Artework(\"form\", states, fields, null);\n}\n```\n\n## Exemplo Completo\n```javascript\nfunction arteworkFormInit() {\n  window.awForm = new Artework(\"form\", states, fields, tables, {\n    debug: true,\n    customAction: function(formMode, renderedFields) {\n      console.log(\"Modo: \" + formMode);\n    },\n    validate: {\n      errorClass: \"artework-field-invalid\",\n      errorClassFormGroup: \"form-group-has-error\",\n      validClass: \"artework-field-success\",\n      validClassFormGroup: \"form-group-has-success\"\n    },\n    bpmStateStyle: {\n      containerSelector: \"section#secCabecalho .artework-status\",\n      colorPrimary: \"#757575\",\n      colorSecondary: \"#F5F5F5\",\n      elementIcon: '<span class=\"flaticon flaticon-tasks\"></span>'\n    }\n  });\n}\n```\n\n## Opções\n| Opção | Tipo | Padrão | Descrição |\n|-------|------|--------|----------|\n| debug | Boolean | false | Logs no console |\n| validate | Boolean/Object | true | Validação de campos |\n| customAction | Function | undefined | Executa após init, recebe (formMode, renderedFields) |\n| validate.errorClass | String | \"artework-field-invalid\" | Classe CSS campo inválido |\n| validate.errorClassFormGroup | String | \"form-group-has-error\" | Classe CSS grupo inválido |\n| validate.validClass | String | \"artework-field-success\" | Classe CSS campo válido |\n| validate.validClassFormGroup | String | \"form-group-has-success\" | Classe CSS grupo válido |\n| bpmStateStyle.containerSelector | String | \"section#secCabecalho .artework-status\" | Container do status |\n| bpmStateStyle.colorPrimary | String | \"#757575\" | Cor fundo status |\n| bpmStateStyle.colorSecondary | String | \"#F5F5F5\" | Cor texto status |\n| bpmStateStyle.elementIcon | String | flaticon-tasks | HTML do ícone |\n\n## Auto-detectados (somente leitura)\n- mobile: Boolean — detectado automaticamente\n- module: \"BPM\" | \"ECM\" | \"WCM\"\n- formMode: \"ADD\" | \"MOD\" | \"VIEW\""
  },
  {
    "id": "bpm",
    "keywords": ["bpm", "workflow", "processo", "formulário bpm", "estado", "atividade", "onload"],
    "content": "# Uso no Fluig BPM\n\nO formulário BPM contém um único form. Referencie pelo name \"form\".\n\n```html\n<head>\n  <link rel=\"stylesheet\" href=\"/style-guide/css/fluig-style-guide.min.css\" />\n  <link rel=\"stylesheet\" href=\"/artework/resources/css/0.5.0/artework.all.min.css\" />\n  <link rel=\"stylesheet\" href=\"YOUR_CUSTOM_STYLE.css\" />\n</head>\n<body class=\"artework-bpm fluig-style-guide\" onload=\"arteworkFormInit()\">\n  <form name=\"form\" role=\"form\">...</form>\n  <script src=\"/artework/resources/js/0.5.0/artework.all.min.js\"></script>\n  <script src=\"YOUR_CUSTOM_SCRIPT.js\"></script>\n  <script>\n    function arteworkFormInit() {\n      window.awForm = new Artework(\"form\", states, fields, tables, { debug: true });\n    }\n  </script>\n</body>\n```\n\n## States (estados do workflow)\nArray de objetos com número da atividade e label:\n```javascript\nvar states = [\n  { state: 0, label: \"Início\" },\n  { state: 2, label: \"Aprovação\" },\n  { state: 4, label: \"Finalizado\" }\n];\n```\n\n## Status BPM Visual\nO framework exibe automaticamente a etapa atual do workflow no formulário com barra visual customizável via bpmStateStyle."
  },
  {
    "id": "ecm",
    "keywords": ["ecm", "documento", "formulário ecm", "sem workflow"],
    "content": "# Uso no Fluig ECM\n\nFormulários ECM não possuem workflow, então states = null.\n\n```html\n<head>\n  <link rel=\"stylesheet\" href=\"/style-guide/css/fluig-style-guide.min.css\" />\n  <link rel=\"stylesheet\" href=\"/artework/resources/css/0.5.0/artework.all.min.css\" />\n</head>\n<body class=\"artework-bpm fluig-style-guide\" onload=\"arteworkFormInit()\">\n  <form name=\"form\" role=\"form\">...</form>\n  <script src=\"/artework/resources/js/0.5.0/artework.all.min.js\"></script>\n  <script>\n    function arteworkFormInit() {\n      window.awForm = new Artework(\"form\", null, fields, tables, { debug: true });\n    }\n  </script>\n</body>\n```"
  },
  {
    "id": "wcm",
    "keywords": ["wcm", "widget", "superwidget", "ftl", "freemarker", "página", "wcm widget"],
    "content": "# Uso no Fluig WCM\n\nEm widgets WCM pode haver mais de um formulário. Use seletor jQuery.\nTabelas pai-filho NÃO se aplicam no WCM (quarto parâmetro = null).\n\n```html\n<#assign reposi='ART000'>\n<#assign versao='1.0.0'>\n<link rel=\"stylesheet\" href=\"/artework/resources/css/0.5.0/artework.all.min.css?v=${versao}\" />\n\n<div id=\"${reposi}_${instanceId}\" class=\"artework-wcm ${reposi} super-widget wcm-widget-class fluig-style-guide\" data-params=\"${reposi}.instance()\">\n  ...\n</div>\n\n<script>\n  var ART000 = SuperWidget.extend({\n    init: function () {\n      const formPedido = new Artework(\"#id-form\", null, fields, null, { debug: true });\n    },\n  });\n</script>\n\n<script src=\"/artework/resources/js/0.5.0/artework.all.min.js?v=${versao}\"></script>\n<script src=\"/${reposi}/resources/js/${reposi}.js?v=${versao}\"></script>\n```"
  },
  {
    "id": "utils",
    "keywords": [
      "utils",
      "utilitário",
      "formfieldsto",
      "setfieldsvalue",
      "stringtojson",
      "jsontostring",
      "hasvalidcontent",
      "validateobjectbyschema",
      "auxiliar"
    ],
    "content": "# Artework.utils\n\nMétodos utilitários disponíveis globalmente:\n\n| Método | Descrição |\n|--------|----------|\n| Artework.utils.formFieldsToObj(Array) | Converte cardCreateDTO do Fluig em objeto JSON |\n| Artework.utils.setFieldsValue(Object) | Grava valores em campos por chave→valor (name do campo) |\n| Artework.utils.stringToJson(String) | Converte string JSON em objeto. Retorna false se inválida |\n| Artework.utils.jsonToString(Object) | Converte objeto em string JSON. Retorna false se inválido |\n| Artework.utils.hasValidContent(Object) | Valida se objeto possui conteúdo |\n| Artework.utils.validateObjectBySchema(Object, Object) | Valida objeto contra um schema |\n\n## Exemplos\n```javascript\n// Converter cardCreateDTO em JSON\nvar dados = Artework.utils.formFieldsToObj(cardData);\n\n// Preencher campos por objeto chave-valor\nArtework.utils.setFieldsValue({ NOME: \"João\", CPF: \"123.456.789-00\" });\n\n// Converter strings JSON\nvar obj = Artework.utils.stringToJson('{\"nome\":\"teste\"}');\nvar str = Artework.utils.jsonToString({ nome: \"teste\" });\n\n// Verificar conteúdo válido\nif (Artework.utils.hasValidContent(meuObj)) { ... }\n```"
  },
  {
    "id": "prototypes",
    "keywords": [
      "prototype",
      "artetostring",
      "artetonumber",
      "artetodate",
      "converter",
      "formatar",
      "número",
      "string",
      "data",
      "moeda",
      "currency"
    ],
    "content": "# JavaScript Prototypes\n\n## Number.prototype.arteToString(options)\nConverte número em string formatada brasileira.\n```javascript\n(1234.56).arteToString()                    // \"1.234,56\"\n(1234.56).arteToString({ prefix: \"R$ \" })   // \"R$ 1.234,56\"\n(0.5).arteToString({ suffix: \"%\" })          // \"0,50%\"\n```\n\n## String.prototype.arteToNumber\nConverte string formatada BR em número.\n```javascript\n\"1.234,56\".arteToNumber    // 1234.56\n\"R$ 100,00\".arteToNumber   // 100\n```\n\n## String.prototype.arteToDate(options)\nConverte string em objeto com dados da data.\n```javascript\n\"15/03/2024\".arteToDate()\n// { moment: momentObj, formatted: \"15/03/2024\", fn: \"há 2 dias\", isValid: true }\n\n\"2024-03-15\".arteToDate({ originalFormat: \"YYYY-MM-DD\", displayFormat: \"DD/MM/YYYY\" })\n```"
  },
  {
    "id": "artetext",
    "keywords": ["artetext", "texto", "textarea", "input text", "contador", "character", "auto height", "maxlength"],
    "content": "# $.fn.artetext — Campos de texto e textarea\n\n## Features\n- Automação de campos input text e textarea\n- Contador de caracteres automático (maxlength)\n- Auto-height em textareas\n- Validação integrada\n- Métodos customizados (privados e globais)\n\n## Configurações\n| Propriedade | Tipo | Padrão | Descrição |\n|-------------|------|--------|----------|\n| debug | Boolean | false | Modo depuração |\n| emptyText | String | \"\" | Texto quando vazio e desabilitado |\n| charCounter | Boolean | true | Exibe contador de caracteres |\n| autoHeight | Boolean | false | Textarea expande automaticamente |\n| validate | Object | false | Configurações de validação |\n\n## Instanciar\n```javascript\n// Simples\nvar $campo = $('input[name=\"NOME\"]').artetext();\n\n// Com validação\nvar $campo = $('input[name=\"NOME\"]').artetext({\n  validate: { required: true, minlength: 3, maxlength: 100 }\n});\n\n// Textarea com auto-height\nvar $campo = $('textarea[name=\"OBS\"]').artetext({\n  autoHeight: true,\n  charCounter: true\n});\n```\n\n## Métodos\n| Método | Descrição | Parâmetros |\n|--------|-----------|------------|\n| enable | Habilita o campo | options |\n| disable | Desabilita o campo | options |\n| destroy | Remove o plugin | options |\n| setValue | Define valor | data, options |\n| getValue | Retorna valor | options |\n\n```javascript\n$('input[name=\"NOME\"]').artetext(\"setValue\", \"João Silva\");\nvar val = $('input[name=\"NOME\"]').artetext(\"getValue\");\n$('input[name=\"NOME\"]').artetext(\"disable\", { emptyText: \"<em>Não informado</em>\" });\n```\n\n## Métodos Customizados\n```javascript\n// Privado (na inicialização)\nvar $campo = $('input[name=\"NOME\"]').artetext({\n  methods: {\n    maiusculo: function() {\n      var val = this.val();\n      return this.artetext(\"setValue\", val.toUpperCase());\n    }\n  }\n});\n$campo.artetext(\"maiusculo\");\n\n// Global\n$.fn.artetext.methods.limpar = function() {\n  return this.artetext(\"setValue\", \"\");\n};\n$('input[name=\"NOME\"]').artetext(\"limpar\");\n```\n\n## Callbacks\n| Callback | Parâmetros |\n|----------|------------|\n| onEnable | $field, options |\n| onDisable | $field, options |\n| onDestroy | $field, options |\n| onChange | $field, value, options |\n\n```javascript\nvar $campo = $('input[name=\"NOME\"]').artetext({\n  callbacks: {\n    onChange: function($field, value, options) {\n      console.log(\"Novo valor:\", value);\n    }\n  }\n});\n```"
  },
  {
    "id": "arteradio",
    "keywords": ["arteradio", "radio", "radio button", "opção", "seleção", "showvalue"],
    "content": "# $.fn.arteradio — Campos radio button\n\n## Features\n- Automação de campos radio com validação\n- Atributo arteradio-showvalue para exibir labels amigáveis no VIEW\n- Compatível com BPM, ECM e WCM\n- Métodos customizados\n\n## Configurações\n| Propriedade | Tipo | Padrão | Descrição |\n|-------------|------|--------|----------|\n| debug | Boolean | false | Modo depuração |\n| emptyText | String | \"\" | Texto quando vazio |\n| validate | Object | false | Validação |\n\n## Instanciar\n```javascript\nvar $campo = $('input[name=\"TIPO\"]').arteradio();\n\nvar $campo = $('input[name=\"TIPO\"]').arteradio({\n  validate: { required: true }\n});\n```\n\n## Atributo arteradio-showvalue\nExibe label amigável no modo VIEW em vez do value técnico:\n```html\n<label><input type=\"radio\" name=\"PRIORIDADE\" value=\"1\" arteradio-showvalue=\"Baixa\"> Baixa</label>\n<label><input type=\"radio\" name=\"PRIORIDADE\" value=\"2\" arteradio-showvalue=\"Média\"> Média</label>\n<label><input type=\"radio\" name=\"PRIORIDADE\" value=\"3\" arteradio-showvalue=\"Alta\"> Alta</label>\n```\n\n## Métodos\n| Método | Descrição | Parâmetros |\n|--------|-----------|------------|\n| enable | Habilita radios | options |\n| disable | Desabilita | options |\n| destroy | Remove plugin | options |\n| setValue | Define valor selecionado | data, options |\n| getValue | Retorna valor selecionado | options |\n\n```javascript\n$('input[name=\"TIPO\"]').arteradio(\"setValue\", \"A\");\nvar val = $('input[name=\"TIPO\"]').arteradio(\"getValue\");\n```\n\n## Callbacks\n| Callback | Parâmetros |\n|----------|------------|\n| onEnable | $field, options |\n| onDisable | $field, options |\n| onChange | $field, value, options |\n\n## Modo VIEW\nO plugin oculta radios não selecionados e exibe o label do selecionado. Se arteradio-showvalue estiver definido, usa esse texto."
  },
  {
    "id": "artenumber",
    "keywords": [
      "artenumber",
      "número",
      "numérico",
      "moeda",
      "currency",
      "maskmoney",
      "decimal",
      "inteiro",
      "máscara",
      "dinheiro",
      "valor"
    ],
    "content": "# $.fn.artenumber — Campos numéricos com máscara\n\n## Features\n- Integração com jquery.maskMoney para formatação\n- Suporte a moedas e valores decimais\n- Validação de valores mínimos/máximos\n- Formatação brasileira automática (1.234,56)\n\n## Configurações\n| Propriedade | Tipo | Padrão | Descrição |\n|-------------|------|--------|----------|\n| debug | Boolean | false | Modo depuração |\n| emptyText | String | \"\" | Texto vazio |\n| prefix | String | \"\" | Prefixo (ex: \"R$ \") |\n| suffix | String | \"\" | Sufixo (ex: \"%\") |\n| thousands | String | \".\" | Separador de milhares |\n| decimal | String | \",\" | Separador decimal |\n| precision | Number | 2 | Casas decimais |\n| allowZero | Boolean | false | Permite zero |\n| allowNegative | Boolean | false | Permite negativos |\n| validate | Object | false | Validação |\n\n## Instanciar\n```javascript\n// Campo monetário\nvar $valor = $('input[name=\"VALOR\"]').artenumber({\n  prefix: \"R$ \",\n  precision: 2,\n  validate: { required: true, min: 0.01 }\n});\n\n// Campo percentual\nvar $perc = $('input[name=\"PERCENTUAL\"]').artenumber({\n  suffix: \"%\",\n  precision: 1,\n  allowZero: true\n});\n\n// Campo inteiro\nvar $qtd = $('input[name=\"QUANTIDADE\"]').artenumber({\n  precision: 0,\n  validate: { required: true, min: 1, max: 999 }\n});\n```\n\n## Métodos\n| Método | Descrição | Parâmetros |\n|--------|-----------|------------|\n| enable | Habilita com máscara | options |\n| disable | Desabilita | options |\n| destroy | Remove plugin | options |\n| setValue | Define valor | data, options |\n| getValue | Retorna { originalValue, localValue, rawValue } | options |\n\n```javascript\n$('input[name=\"VALOR\"]').artenumber(\"setValue\", 1234.56);\nvar dados = $('input[name=\"VALOR\"]').artenumber(\"getValue\");\n// { originalValue: \"1.234,56\", localValue: { ... }, rawValue: 1234.56 }\n```\n\n## Métodos Customizados\n```javascript\n// Global\n$.fn.artenumber.methods.somar = function(valor) {\n  var atual = this.artenumber(\"getValue\").rawValue || 0;\n  return this.artenumber(\"setValue\", atual + valor);\n};\n$('input[name=\"VALOR\"]').artenumber(\"somar\", 100);\n```\n\n## Callbacks\n| Callback | Parâmetros |\n|----------|------------|\n| onEnable | $field, options |\n| onDisable | $field, options |\n| onChange | $field, value, options |\n\n## Integração com Prototypes\n```javascript\nvar num = \"1.234,56\".arteToNumber;  // 1234.56\nvar str = (1234.56).arteToString({ prefix: \"R$ \" }); // \"R$ 1.234,56\"\n```"
  },
  {
    "id": "artedate",
    "keywords": [
      "artedate",
      "data",
      "date",
      "calendário",
      "calendar",
      "moment",
      "hora",
      "datetime",
      "tempo relativo",
      "fromnow"
    ],
    "content": "# $.fn.artedate — Campos de data com calendário\n\n## Features\n- Integração com FLUIGC.calendar\n- Formatação flexível com Moment.js\n- Tempo relativo (\"há 2 dias\")\n- Validação de datas\n\n## Configurações\n| Propriedade | Tipo | Padrão | Descrição |\n|-------------|------|--------|----------|\n| debug | Boolean | false | Depuração |\n| emptyText | String | \"\" | Texto vazio |\n| originalFormat | String | \"DD/MM/YYYY\" | Formato entrada |\n| displayFormat | String | \"DD/MM/YYYY\" | Formato exibição VIEW |\n| showFromNow | Boolean | true | Tempo relativo no help-block |\n| fromNowHours | Boolean | false | Diferença em horas ou dias |\n| useCurrent | Boolean | false | Data atual como padrão |\n| validate | Object | false | Validação |\n\n## Instanciar\n```javascript\nvar $campo = $('input[name=\"DATA\"]').artedate();\n\nvar $campo = $('input[name=\"DATA\"]').artedate({\n  originalFormat: \"DD/MM/YYYY HH:mm\",\n  displayFormat: \"DD [de] MMMM [de] YYYY [às] HH:mm\",\n  showFromNow: true,\n  validate: { required: true }\n});\n```\n\n## Métodos\n| Método | Descrição |\n|--------|----------|\n| enable | Habilita calendário |\n| disable | Desabilita campo |\n| destroy | Remove plugin |\n| setValue | Define data (String) |\n| getValue | Retorna { originalvalue, localValue, dt (moment), rawValue } |\n\n```javascript\n$('input[name=\"DATA\"]').artedate(\"setValue\", \"15/03/2024\");\nvar dados = $('input[name=\"DATA\"]').artedate(\"getValue\");\n```\n\n## Métodos Customizados\n```javascript\n// Global\n$.fn.artedate.methods.definirHoje = function() {\n  return this.artedate(\"setValue\", moment().format(\"DD/MM/YYYY\"));\n};\n$.fn.artedate.methods.adicionarDias = function(dias) {\n  var dados = this.artedate(\"getValue\");\n  if (dados.dt && dados.dt.isValid()) {\n    return this.artedate(\"setValue\", dados.dt.clone().add(dias, \"days\").format(\"DD/MM/YYYY\"));\n  }\n  return this;\n};\n\n// Uso\n$('input[name=\"DATA\"]').artedate(\"definirHoje\");\n$('input[name=\"DATA_VENC\"]').artedate(\"adicionarDias\", 30);\n```\n\n## Callbacks\n| Callback | Parâmetros |\n|----------|------------|\n| onEnable | $field, options |\n| onDisable | $field, options |\n| onDestroy | $field, options |\n| onChange | $field, date (Moment), options |\n\n```javascript\nvar $campo = $('input[name=\"DATA\"]').artedate({\n  callbacks: {\n    onChange: function($field, date, options) {\n      if (date && date.isValid()) {\n        console.log(\"Selecionou:\", date.format(\"YYYY-MM-DD\"));\n        $('input[name=\"DATA_FIM\"]').artedate(\"setValue\", date.clone().add(30, \"days\").format(\"DD/MM/YYYY\"));\n      }\n    }\n  }\n});\n```\n\n## HTML Recomendado\n```html\n<div class=\"form-group\">\n  <label class=\"control-label\">Data do Evento:</label>\n  <div class=\"input-group\">\n    <input type=\"text\" class=\"form-control\" name=\"DATA_EVENTO\" />\n    <span class=\"input-group-addon\"><i class=\"fa fa-calendar\"></i></span>\n  </div>\n  <div class=\"help-block\"></div>\n</div>\n```\n\n## Modo VIEW\n1. Valida data com Moment.js\n2. Formata conforme displayFormat\n3. Exibe tempo relativo no help-block\n4. Oculta input e cria span\n5. Preserva valor em data-raw-value"
  },
  {
    "id": "artezoom",
    "keywords": [
      "artezoom",
      "zoom",
      "select",
      "select2",
      "busca",
      "ajax",
      "dataset",
      "consulta",
      "autocomplete",
      "pesquisa",
      "lookup",
      "limpar"
    ],
    "content": "# $.fn.artezoom — Campos de busca/zoom (Select2)\n\nNo Fluig, campos \"select\" e campos \"zoom\" utilizam o mesmo plugin artezoom, baseado no Select2. Sempre que se falar em campo select no contexto do Artework, usa-se $.fn.artezoom.\n\n## Features\n- Integração com Select2\n- Busca AJAX (datasets Fluig, APIs)\n- Dados estáticos\n- Campo de descrição vinculado\n- Templates customizados\n- Validação integrada\n\n## Configurações\n| Propriedade | Tipo | Padrão | Descrição |\n|-------------|------|--------|----------|\n| debug | Boolean | false | Depuração |\n| emptyText | String | \"\" | Texto vazio |\n| placeholder | String | \"Pesquisar...\" | Placeholder do select2 |\n| minimumInputLength | Number | 1 | Mínimo de caracteres para busca |\n| allowClear | Boolean | true | Permite limpar seleção |\n| descriptionField | String | null | Name do campo que recebe a descrição |\n| validate | Object | false | Validação |\n\n## Instanciar com AJAX (Dataset Fluig)\n```javascript\nvar $campo = $('select[name=\"COD_CLIENTE\"]').artezoom({\n  placeholder: \"Buscar cliente...\",\n  descriptionField: \"DESC_CLIENTE\",\n  minimumInputLength: 2,\n  ajax: {\n    url: \"/api/public/ecm/dataset/search\",\n    dataType: \"json\",\n    data: function(params) {\n      return {\n        datasetId: \"ds_clientes\",\n        filterFields: \"nome,codigo\",\n        searchText: params.term\n      };\n    },\n    processResults: function(data) {\n      return {\n        results: data.content.map(function(item) {\n          return { id: item.codigo, text: item.codigo + \" - \" + item.nome, description: item.nome };\n        })\n      };\n    }\n  },\n  validate: { required: true }\n});\n```\n\n## Instanciar com dados estáticos\n```javascript\nvar $campo = $('select[name=\"UF\"]').artezoom({\n  data: [\n    { id: \"SP\", text: \"SP - São Paulo\" },\n    { id: \"RJ\", text: \"RJ - Rio de Janeiro\" },\n    { id: \"MG\", text: \"MG - Minas Gerais\" }\n  ],\n  descriptionField: \"DESC_UF\"\n});\n```\n\n## Templates customizados\n```javascript\nvar $campo = $('select[name=\"PRODUTO\"]').artezoom({\n  ajax: { ... },\n  templateResult: function(item) {\n    if (item.loading) return item.text;\n    return $(\"<div>\").html(\"<strong>\" + item.id + \"</strong><br><small>\" + item.text + \"</small>\");\n  },\n  templateSelection: function(item) {\n    return item.id ? item.id + \" - \" + item.text : item.text;\n  }\n});\n```\n\n## Métodos\n| Método | Descrição |\n|--------|----------|\n| enable | Habilita Select2 |\n| disable | Desabilita |\n| destroy | Remove plugin |\n| setValue | Define valor { id, text, description } |\n| getValue | Retorna valor selecionado |\n| clear | Limpa a seleção atual |\n\n```javascript\n// Definir valor\n$('select[name=\"COD_CLIENTE\"]').artezoom(\"setValue\", { id: \"001\", text: \"001 - ACME\", description: \"ACME Corp\" });\n\n// Obter valor\nvar val = $('select[name=\"COD_CLIENTE\"]').artezoom(\"getValue\");\n\n// Limpar campo\n$('select[name=\"COD_CLIENTE\"]').artezoom(\"clear\");\n```\n\n## Callbacks\n| Callback | Parâmetros |\n|----------|------------|\n| onEnable | $field, options |\n| onDisable | $field, options |\n| onChange | $field, value, options |\n| onClear | $field, options |\n\n```javascript\nvar $campo = $('select[name=\"FORNECEDOR\"]').artezoom({\n  callbacks: {\n    onChange: function($field, value, options) {\n      if (value && value.cnpj) {\n        $('input[name=\"CNPJ\"]').artetext(\"setValue\", value.cnpj);\n      }\n    },\n    onClear: function($field, options) {\n      $('input[name=\"CNPJ\"]').artetext(\"setValue\", \"\");\n    }\n  }\n});\n```\n\n## HTML Recomendado\n```html\n<div class=\"form-group\">\n  <label class=\"control-label\">Cliente:</label>\n  <select class=\"form-control\" name=\"COD_CLIENTE\"></select>\n  <input type=\"hidden\" name=\"DESC_CLIENTE\" />\n</div>\n```"
  },
  {
    "id": "artetable",
    "keywords": [
      "artetable",
      "tabela",
      "pai-filho",
      "pai filho",
      "table",
      "filho",
      "adicionar linha",
      "remover linha",
      "csv",
      "exportar",
      "tableid"
    ],
    "content": "# $.fn.artetable — Tabelas pai-filho\n\n## Features\n- Gestão completa de tabelas pai-filho Fluig\n- Automação de campos dentro da tabela\n- Adicionar/remover linhas com confirmação\n- Callbacks para manipulação avançada\n- Exportação CSV\n- Validação por linha\n- Campos calculados\n\n## Configurações\n| Propriedade | Tipo | Padrão | Descrição |\n|-------------|------|--------|----------|\n| debug | Boolean | false | Depuração |\n| tableId | String | obrigatório | ID da tabela pai-filho Fluig |\n| fields | Array | [] | Configuração dos campos da tabela |\n| addLabel | String | \"Adicionar\" | Label do botão adicionar |\n| removeLabel | String | \"Remover\" | Label do botão remover |\n| confirmRemove | Boolean | true | Confirma antes de remover |\n| confirmRemoveMessage | String | \"Deseja remover?\" | Mensagem de confirmação |\n| maxRows | Number | 0 | Máximo de linhas (0=ilimitado) |\n| csvExport | Boolean | false | Habilita exportação CSV |\n| csvFilename | String | \"export\" | Nome do arquivo CSV |\n| validate | Object | false | Validação global |\n\n## Instanciar\n```javascript\nvar $tabela = $(\"#tableProdutos\").artetable({\n  tableId: \"tableProdutos\",\n  maxRows: 50,\n  confirmRemove: true,\n  csvExport: true,\n  csvFilename: \"produtos\",\n  fields: [\n    { name: \"COD_PROD\", type: \"zoom\", config: { ajax: {...}, descriptionField: \"DESC_PROD\" } },\n    { name: \"DESC_PROD\", type: \"text\", config: { validate: { required: true } } },\n    { name: \"QTD\", type: \"number\", config: { precision: 0, validate: { required: true, min: 1 } } },\n    { name: \"VL_UNIT\", type: \"number\", config: { prefix: \"R$ \", validate: { required: true } } },\n    { name: \"VL_TOTAL\", type: \"number\", config: { prefix: \"R$ \" } }\n  ]\n});\n```\n\n## Métodos\n| Método | Descrição |\n|--------|----------|\n| addRow | Adiciona nova linha |\n| removeRow | Remove linha por índice |\n| getRowData | Retorna dados de uma linha |\n| getAllData | Retorna todos os dados da tabela |\n| getRowCount | Retorna número de linhas |\n| exportCSV | Exporta tabela para CSV |\n| validate | Valida todas as linhas |\n| enable | Habilita tabela |\n| disable | Desabilita (modo VIEW) |\n| destroy | Remove plugin |\n\n```javascript\n$tabela.artetable(\"addRow\");\nvar dados = $tabela.artetable(\"getAllData\");\n$tabela.artetable(\"exportCSV\");\nvar total = $tabela.artetable(\"getRowCount\");\n```\n\n## Callbacks\n| Callback | Parâmetros |\n|----------|------------|\n| onAddRow | $table, $row, rowIndex |\n| onRemoveRow | $table, $row, rowIndex |\n| onEnable | $table, options |\n| onDisable | $table, options |\n| onFieldChange | $table, $field, value, rowIndex |\n\n```javascript\nvar $tabela = $(\"#tableProdutos\").artetable({\n  tableId: \"tableProdutos\",\n  fields: [...],\n  callbacks: {\n    onFieldChange: function($table, $field, value, rowIndex) {\n      var $row = $field.closest(\"tr\");\n      var qtd = $row.find('[name=\"QTD\"]').artenumber(\"getValue\").rawValue || 0;\n      var vlUnit = $row.find('[name=\"VL_UNIT\"]').artenumber(\"getValue\").rawValue || 0;\n      $row.find('[name=\"VL_TOTAL\"]').artenumber(\"setValue\", qtd * vlUnit);\n    }\n  }\n});\n```\n\n## HTML Recomendado\n```html\n<table id=\"tableProdutos\" class=\"table table-bordered\">\n  <thead>\n    <tr>\n      <th>Código</th><th>Descrição</th><th>Qtd</th><th>Vl. Unit.</th><th>Vl. Total</th>\n    </tr>\n  </thead>\n  <tbody></tbody>\n</table>\n```"
  },
  {
    "id": "artecheck",
    "keywords": ["artecheck", "checkbox", "check", "switch", "toggle", "marcação"],
    "content": "# $.fn.artecheck — Campos checkbox/switch\n\nPlugin para automação de campos checkbox e switch em formulários Fluig.\n\n## Instanciar\n```javascript\nvar $campo = $('input[name=\"ATIVO\"]').artecheck();\n\nvar $campo = $('input[name=\"ACEITE\"]').artecheck({\n  validate: { required: true }\n});\n```\n\n## Métodos\n| Método | Descrição |\n|--------|----------|\n| enable | Habilita checkbox |\n| disable | Desabilita |\n| setValue | Define checked/unchecked |\n| getValue | Retorna estado do checkbox |\n\n```javascript\n$('input[name=\"ATIVO\"]').artecheck(\"setValue\", true);\nvar checked = $('input[name=\"ATIVO\"]').artecheck(\"getValue\");\n```"
  },
  {
    "id": "fields",
    "keywords": ["fields", "campo", "configuração de campo", "array fields", "type", "config", "field", "renderizar"],
    "content": "# Configuração de Fields\n\nO array fields define como cada campo do formulário será inicializado e gerido.\n\n## Estrutura\n```javascript\nvar fields = [\n  {\n    name: \"NOME_CAMPO\",     // name do input HTML\n    type: \"text\",           // tipo: text, radio, zoom, number, check, date\n    state: [0, 2],          // estados BPM em que o campo aparece (omitir = todos)\n    config: {               // configurações do plugin específico\n      validate: { required: true }\n    }\n  }\n];\n```\n\n## Tipos disponíveis\n| type | Plugin | Descrição |\n|------|--------|----------|\n| text | $.fn.artetext | Inputs text e textarea |\n| radio | $.fn.arteradio | Radio buttons |\n| zoom | $.fn.artezoom | Busca/Select2 |\n| number | $.fn.artenumber | Campos numéricos |\n| check | $.fn.artecheck | Checkbox/switch |\n| date | $.fn.artedate | Data/calendário |\n\n## Exemplo Completo\n```javascript\nvar fields = [\n  { name: \"NOME\", type: \"text\", config: { validate: { required: true, minlength: 3 } } },\n  { name: \"CPF\", type: \"text\", config: { validate: { required: true } } },\n  { name: \"DATA_NASC\", type: \"date\", config: { displayFormat: \"DD/MM/YYYY\", showFromNow: true } },\n  { name: \"SALARIO\", type: \"number\", config: { prefix: \"R$ \", precision: 2 } },\n  { name: \"COD_DEPTO\", type: \"zoom\", state: [0, 2], config: { ajax: {...}, descriptionField: \"DESC_DEPTO\" } },\n  { name: \"TIPO\", type: \"radio\", config: { validate: { required: true } } },\n  { name: \"ATIVO\", type: \"check\" }\n];\n```"
  },
  {
    "id": "states",
    "keywords": ["states", "estado", "workflow", "atividade", "bpm state", "fase", "etapa"],
    "content": "# Configuração de States (BPM)\n\nO array states define as atividades/etapas do workflow BPM.\n\n## Estrutura\n```javascript\nvar states = [\n  { state: 0, label: \"Abertura\" },\n  { state: 2, label: \"Análise Gerencial\" },\n  { state: 4, label: \"Aprovação Diretoria\" },\n  { state: 6, label: \"Encerrado\" }\n];\n```\n\n## Detecção automática\nO framework detecta o estado atual via variável global arteWkNumState (injetada pelo Fluig BPM).\n\n## Uso no Fields\nO campo \"state\" no fields controla em quais atividades o campo aparece habilitado:\n```javascript\n{ name: \"APROVADOR\", type: \"zoom\", state: [2, 4], config: {...} }\n// Campo só habilitado nas atividades 2 e 4\n```\n\n## Para ECM e WCM\nPasse null como segundo parâmetro:\n```javascript\nnew Artework(\"form\", null, fields, tables);\n```"
  },
  {
    "id": "validation",
    "keywords": [
      "validação",
      "validate",
      "required",
      "obrigatório",
      "erro",
      "valid",
      "minlength",
      "maxlength",
      "min",
      "max"
    ],
    "content": "# Validação de Campos\n\nO Artework integra jquery.validate para validação automática.\n\n## Configurar validação por campo\n```javascript\n// No fields array\n{ name: \"EMAIL\", type: \"text\", config: { validate: { required: true, email: true } } }\n\n// Ou direto no plugin\n$('input[name=\"EMAIL\"]').artetext({ validate: { required: true, email: true } });\n```\n\n## Regras disponíveis (jquery.validate)\n| Regra | Tipo | Descrição |\n|-------|------|----------|\n| required | Boolean/Object | Campo obrigatório |\n| email | Boolean | Validação de email |\n| url | Boolean | Validação de URL |\n| minlength | Number | Comprimento mínimo |\n| maxlength | Number | Comprimento máximo |\n| min | Number | Valor mínimo |\n| max | Number | Valor máximo |\n| equalTo | String | Igual a outro campo |\n\n## Required condicional\n```javascript\n{ validate: { required: { depends: function(el) { return $(el).is(\":visible\"); } } } }\n```\n\n## Classes CSS de validação\n- Campo inválido: .artework-field-invalid\n- Grupo inválido: .form-group-has-error\n- Campo válido: .artework-field-success\n- Grupo válido: .form-group-has-success\n\n## Personalizar classes\n```javascript\nnew Artework(\"form\", states, fields, tables, {\n  validate: {\n    errorClass: \"minha-classe-erro\",\n    errorClassFormGroup: \"meu-grupo-erro\"\n  }\n});\n```"
  },
  {
    "id": "layout",
    "keywords": ["layout", "artework_layout", "footer", "slot", "página", "wcm layout", "loading", "backtotop"],
    "content": "# Layout Artework (WCM)\n\nLayout customizado para páginas WCM do Fluig.\n\n## Features\n- Slot principal editável\n- Footer com informações de versão\n- Integração com FLUIGC.backToTop\n- Loading global (window.arteworkLoading)\n\n## Uso do Loading Global\n```javascript\n// Exibir loading\nwindow.arteworkLoading.show();\n\n// Ocultar loading\nwindow.arteworkLoading.hide();\n\n// Verificar se está ativo\nwindow.arteworkLoading.isActive(); // true/false\n```\n\n## Estrutura do Layout (FTL)\n```html\n<div class=\"artework wcm-wrapper-content content fluig-style-guide\">\n  <div class=\"wcm-all-content\">\n    <div id=\"wcm-content\">\n      <div class=\"editable-slot slotfull layout-1-1\" id=\"divSlotPrincipal\">\n        <!-- Slot principal para widgets -->\n      </div>\n      <div id=\"artework_footer\">\n        <!-- Footer automático com versão e copyright -->\n      </div>\n    </div>\n  </div>\n</div>\n```"
  },
  {
    "id": "coding",
    "keywords": ["padrão", "código", "eslint", "prettier", "convenção", "camelcase", "boas práticas", "estilo"],
    "content": "# Padrões de Código do Artework\n\n## Convenções\n- JavaScript ES6+ para novos desenvolvimentos\n- jQuery é obrigatório (peer dependency do Fluig)\n- Prefixo \"arte\" em plugins: $.fn.arte[nome]\n- camelCase para variáveis e funções\n- Comentários em inglês, documentação em português BR\n\n## ESLint\n- Indent: 2 espaços\n- camelCase: obrigatório (error)\n- no-unused-vars: warning\n- ecmaVersion: 2020\n- Globals: arteWkNumState, arteFormMod, arteWkMobile, moment, WCMAPI, FLUIGC, SuperWidget\n\n## Prettier\n- tabWidth: 2, useTabs: false\n- printWidth: 200\n- FTL files: parser html\n\n## Variáveis Globais do Fluig\n- arteWkNumState: número do estado atual do workflow\n- arteFormMod: modo do formulário (ADD/MOD/VIEW)\n- arteWkMobile: indica se é dispositivo móvel\n- WCMAPI: API WCM do Fluig\n- FLUIGC: componentes visuais do Fluig\n- SuperWidget: base para widgets WCM"
  },
  {
    "id": "viewmode",
    "keywords": ["view", "modo view", "visualização", "somente leitura", "disable", "desabilitar", "read only"],
    "content": "# Modo VIEW\n\nNo modo VIEW (visualização), todos os plugins se comportam de forma especial:\n\n## Comportamento padrão\n1. O input original é ocultado\n2. Um span com o valor formatado é exibido\n3. Classe \"arte-applied-view-mode\" é adicionada\n4. Valor bruto preservado em data-raw-value\n\n## Como desabilitar manualmente\n```javascript\n$('input[name=\"NOME\"]').artetext(\"disable\", { emptyText: \"<em>Não informado</em>\" });\n$('input[name=\"DATA\"]').artedate(\"disable\", { displayFormat: \"DD [de] MMMM [de] YYYY\" });\n$('input[name=\"VALOR\"]').artenumber(\"disable\");\n$('input[name=\"TIPO\"]').arteradio(\"disable\");\n```\n\n## emptyText\nTodos os plugins suportam a opção emptyText que define o que exibir quando o campo está vazio no modo VIEW.\n\n## Detecção automática\nO framework detecta automaticamente o modo (ADD/MOD/VIEW) e aplica disable em todos os campos quando VIEW."
  },
  {
    "id": "build",
    "keywords": ["build", "gulp", "compilar", "deploy", "sass", "minificar", "concat", "dev", "watch"],
    "content": "# Build System (Gulp)\n\n## Comandos\n- npm run dev — Modo watch com hot reload\n- npm run build — Build de produção\n\n## O que o build faz\n1. Compila SCSS → CSS\n2. Minifica CSS (cleanCSS)\n3. Concatena JS (artework.all.min.js)\n4. Minifica JS (uglify)\n5. Substitui versão nos arquivos\n6. Copia para diretórios de widget\n\n## Dependências de dev\ngulp, gulp-sass, gulp-clean-css, gulp-concat-callback, gulp-uglify, gulp-rename, gulp-replace, gulp-header"
  }
];
