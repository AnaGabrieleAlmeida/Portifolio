// Dados da ficha: você pode trocar os nomes, emojis, textos e valores!
const perfis = {
  //Atributos 
  estudante: {
    imagem: "img/nerd.png",
    alt: "Personagem estudando com lápis e borracha",
    classe: "Classe: Estudante de Computação • Lv. 2",
    bio: "Focada em aprender, muito organizada e bem humorada",
    atributos: [
      { nome: "Lógica", valor: 65 },
      { nome: "HTML e CSS", valor: 60 },
      { nome: "Foco nos Estudos", valor: 70 },
      { nome: "Paciência", valor: 50 } 
    ],
    inventario: ["VS Code", "C & Python", "SQL", "Anotações de Aula","Oculos"], 
    historia: ["Ana, conviveu muito com o peso academico em seus ombros, sempre tirando notas boas no ensino medio",
      "Porém ela nunca soube muito bem que caminho seguir na universidade, tentou outra faculdade mas que no final não ha deixou confortavel",
      "Até que ela se encontrou e se entendeu com dificuldade, mas se entendeu com a parte da tecnologia, algo que sempre esteve presente em sua vida"
    ]
    
  },
  projetos: {
    imagem: "img/projet.png",
    alt: "Personagem com estrela dourada",
    classe: "Classe: Criativa que Transborda • Lv. 3",
    bio: "Tenho Criatividade para doar e vender, mas também gosto de testar coisas novas.",
    atributos: [
      { nome: "Criatividade Visual", valor: 85 },
      { nome: "JavaScript Básico", valor: 40 },
      { nome: "Organização de Código", valor: 70 },
      { nome: "Vontade de Testar Coisas Novas", valor: 90 }
      ],
    inventario: ["GitHub", "HTML / CSS / JS", "Sites", "Linkedin", "Sistema de notas"],
    historia: ["Quanto mais ela se aprofundava nos caminhos da tecnologia, mais ela entendia a complexidade de seus futuros projetos",
      "Ana, apesar de tudo venceu os desafios e criou, conquistou projetos dos quais se orgulha, entre sites e um sistema de notas&medias de escola"]
    
  },
  hobbies: {
    imagem: "img/hob.png",
    alt: "Personagem segurando um pincel",
    classe: "Classe: Fora da Rotina • Lv. 4",
    bio: "Você nunca sabe o que esperar de alguem fora do academico.",
    atributos: [
      { nome: "Imersão em Histórias", valor: 90 },
      { nome: "Artesanato e Detalhes", valor: 50 },
      { nome: "Energia e Dança", valor: 90 },
      { nome: "Conhecimentos Gerais & RPG", valor: 80 }
      ],
    inventario: ["RPG de Mesa", "Hama Beads", "Música & Edição", "Biscuit ou Ceramica fria", "Livros de Fantasia, Ficção e Terror"],
    historia: ["Não podemos dizer que uma pessoa se resume a sua vida academica e muito menos sobre seus feitos",
      "Todos nós temos hobbies, uma parte de nós que poucos veem, e claro que Ana não é diferente, ela tem hobbies que a fazem se sentir viva e feliz",
      "Como RPG de mesa, artesanato, musica,dança e leitura."]
  }
};
//Monntação e atualização visual 
const botoes = document.querySelectorAll(".btn-modo");
const avatarEl = document.getElementById("avatar");
const classeEl = document.getElementById("classePersonagem");
const bioEl = document.getElementById("bioPersonagem");
const listaEl = document.getElementById("listaAtributos");
const listaInventarioEl = document.getElementById("listaInventario");


function renderizarPerfil(chaveModo) {
  const perfil = perfis[chaveModo];
  if (!perfil) return; 
  if (listaInventarioEl) {
  listaInventarioEl.innerHTML = "";
  (perfil.inventario || []).forEach((item) => {
    const li = document.createElement("li");
    li.className = "item-inventario";
    li.textContent = item;
    listaInventarioEl.appendChild(li); 
    const textoHistoriaEl = document.getElementById("textoHistoria");

if (textoHistoriaEl) {
  textoHistoriaEl.innerHTML = "";
  (perfil.historia || []).forEach((paragrafo) => {
    const p = document.createElement("p");
    p.textContent = paragrafo;
    textoHistoriaEl.appendChild(p);
  });
}
  });
}

  avatarEl.innerHTML = `<img src="${perfil.imagem}" alt="${perfil.alt}">`;
  classeEl.textContent = perfil.classe;
  bioEl.textContent = perfil.bio;

  // Cria as barras de progresso dinamicamente
  listaEl.innerHTML = "";
  perfil.atributos.forEach((attr) => {
    const item = document.createElement("div");
    item.innerHTML = `
      <div class="status-cabecalho">
        <span>${attr.nome}</span>
        <strong>${attr.valor}/100</strong>
      </div>
      <div class="barra-externa">
        <div class="barra-interna" style="width: 0%;"></div>
      </div>
    `;
    listaEl.appendChild(item);

    // Pequeno atraso para a animação de largura funcionar suavemente
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const barra = item.querySelector(".barra-interna");
        barra.style.width = `${attr.valor}%`;
      });
    });
  });

  // Atualiza qual botão parece selecionado
  botoes.forEach((btn) => {
    btn.classList.toggle("ativo", btn.dataset.modo === chaveModo);
  });
}

botoes.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderizarPerfil(btn.dataset.modo);
  });
});

// Renderiza o modo inicial ao abrir a página
renderizarPerfil("estudante");