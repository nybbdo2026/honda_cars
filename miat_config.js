const brands = [
    { name: "BYD", img: "img/BYD.png" },
    { name: "Honda", img: "img/Honda.png" }, 
    { name: "Toyota", img:"img/Toyota.png" }, 
    { name: "Volkswagon", img:"img/Volkswagon.png" }
  ];

const category = "Carros"

const attributes = ["Aventura","Liberdade","Descoberta","Escapar","Não convencional","Arriscado","Liberação","Ousadia","Revolucionária","Orgulho","Perfeição","Reconhecimento","Sucesso","Sofisticação","Conquista","Confiança","Poderoso","Forte","Exclusividade","Superior","Ambição","Alegria","Despreocupação","Prazer","Alívio","Relaxamento","Otimismo","Mente aberta","Estar em paz comigo mesma","Satisfação","Conforto","Disciplina","Controle","Razão","Eficiência","Precisão","Pragmático","Prático","Funcional","Experiente","Comprovado","Segurança","Proximidade","proteção","Paz de espírito","Se sentir em casa","Aceitação pelos outros","Confiável","Confiar","Parceira","Entusiasmo","Ânimo pela vida","Inspiração","Vitalidade","Diversão","Individualidade","Exploração","Curiosidade","Mudança","Trend","Criatividade","Inovadora"];

const pretest_attributes = [
  "Quente", 
  "Frio", 
  "Perigoso",
  "Refrescante", 
  "Fofo",
  "Macio"
];


const pretest_images = [
  {name: "Cat", img: "pretest_img/pretest_cat.png", correct: ["Fofo", "Macio"]},
  {name: "Fire", img:"pretest_img/pretest_fire.png", correct:["Perigoso", "Quente"]}, 
  {name: "Icecube", img: "pretest_img/pretest_icecube.png", correct:["Frio", "Refrescante"]}
]

const pretest_attributes_multiple = ["Quente", "Frio", "Perigoso", "Refrescante", "Fofo", "Macio", "Viagem", "Empolgação", "Preciso", "Tempo", "Profundo", "Molhado"]

const pretest_images_multiple = [
  {name: "Cat", img: "pretest_img/pretest_cat.png", correct: ["Fofo", "Macio"]},
  {name: "Fire", img:"pretest_img/pretest_fire.png", correct:["Perigoso", "Quente"]}, 
  {name: "Icecube", img: "pretest_img/pretest_icecube.png", correct:["Frio", "Refrescante"]}, 
  {name: "Driving", img: "pretest_img/pretest_driving.png", correct:["Viagem", "Empolgação"]}, 
  {name: "Ocean", img: "pretest_img/pretest_ocean.png", correct:["Profundo", "Molhado"]},
  {name: "Clock", img: "pretest_img/pretest_clock.png", correct:["Preciso", "Tempo"]}
]


const survey_name = "Honda Cars Survey"
