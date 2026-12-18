/* ============================================================================
   DR. JOÃO DINALI — PRÉ-CONSULTA ONLINE · arquivo de configuração
   ----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.
   Altere apenas o que está entre aspas.
   ========================================================================== */
window.PRE_CONFIG = {

  // URL do robô (Google Apps Script) que recebe a ficha e manda o resumo por
  // e-mail para o Dr. João e a equipe. Passo a passo no LEIA-ME.md.
  // Enquanto estiver vazio, a página funciona em MODO DE TESTE (não envia nada).
  endpointUrl: "https://script.google.com/macros/s/AKfycby1gBWuS6KeMbuCTj_ScGqYGdvVC-KjES7q1xtKMOizcGzCrQOpQrEa-SO66coF5BWDqw/exec",

  // Senha simples entre o site e o robô. Precisa ser IGUAL à WRITE_KEY do Code.gs.
  writeKey: "dinali-pre-2026",

  doctorName:  "Dr. João Dinali",
  doctorShort: "Dr. João",
  crm:         "CRM-MG 88.768",
  clinic:      "Instituto Dinali",
  tagline:     "Transplante capilar com alto padrão e resultado natural",
  address:     "Av. Olegário Maciel, 1453 · Belo Horizonte / MG",

  // WhatsApp do agendamento (só dígitos: 55 + DDD + número). Deixe "" para esconder o botão.
  supportWhatsapp: "553190686500",

  // Instagram (aparece no rodapé e na tela final)
  instagram: "drjoaodinali",

  // Link da política de privacidade (LGPD). Deixe "" se não houver.
  privacyUrl: ""
};
