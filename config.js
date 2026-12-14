/* =====================================================
   CONFIGURAÇÃO DO CLIENTE
   Para cada cliente, edite só este arquivo (e troque a foto).
   ===================================================== */
window.CONFIG = {

  // Nome e emoji que aparecem na abertura e no topo
  nome: "Praia do Rosa",
  emoji: "🌹",
  subtitulo: "Divida os gastos da viagem sem complicação.",

  // Imagens (coloque os arquivos na mesma pasta do index.html)
  foto: "foto.jpg",   // capa da abertura
  logo: "",           // opcional: ex. "logo.png" (deixe "" para não mostrar)

  // Cores (códigos hexadecimais)
  cores: {
    principal: "#DE3566",   // cor dos botões e destaques
    claro:     "#FF9BAE",   // versão clara da principal (usada no modo escuro)
    rosa:      "#FF9BAE",
    amarelo:   "#FCCC60",
    laranja:   "#FF9B3D",
    verde1:    "#BAC664",
    verde2:    "#72BA2C"
  },

  // Moeda (código ISO) e formato de número
  moeda: { codigo: "BRL", locale: "pt-BR" },

  // Dados do projeto Firebase (veja o passo a passo)
  // Deixe vazio para testar sem salvar.
  firebase: {
    apiKey: "AIzaSyCrnnQwpd74MUQb5s2GCDtm3w_OqeDoSGM",
    authDomain: "racha-viagem-1c229.firebaseapp.com",
    projectId: "racha-viagem-1c229",
    appId: "1:39487525825:web:f8b4667242927ce4e99540"
  }
};
