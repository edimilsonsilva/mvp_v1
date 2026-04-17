const projetos = [
  {
    id: 1,
    title: "Portfólio V1 - MVP",
    description:
      "Primeira versão do portfólio profissional desenvolvida com HTML5, CSS3 e JavaScript puro. Inclui seções de Sobre mim, Projetos renderizados dinamicamente via array e Contatos.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    link: "https://github.com/edimilsonsilva/mvp_v1.git",
  },
  {
    id: 2,
    title: "Portfólio V2 - Migração React",
    description:
      "Segunda versão do portfólio, migrada para React com componentização, renderização dinâmica de projetos e publicação na Vercel.",
    tags: ["React", "CSS3", "JavaScript"],
    link: "#",
  },
  {
    id: 3,
    title: "Projetos em breve",
    description:
      "Estou no início da minha jornada em programação e em breve novos projetos serão adicionados aqui.",
    tags: ["Em desenvolvimento"],
    link: "https://github.com/edimilsonsilva",
  },
];

function criarBadge(texto) {
  const span = document.createElement("span");
  span.className = "badge";
  span.textContent = texto;
  return span;
}

function renderizarProjetos() {
  const listaProjetos = document.getElementById("lista-projetos");

  projetos.forEach((projeto) => {
    const artigo = document.createElement("article");
    artigo.className = "card-projeto";

    const titulo = document.createElement("h3");
    titulo.textContent = projeto.title;

    const descricao = document.createElement("p");
    descricao.textContent = projeto.description;

    const tecnologias = document.createElement("div");
    tecnologias.className = "tecnologias";

    projeto.tags.forEach((tag) => {
      tecnologias.appendChild(criarBadge(tag));
    });

    const link = document.createElement("a");
    link.className = "btn-projeto";
    link.href = projeto.link;
    link.textContent = "Ver projeto";
    if (projeto.link && projeto.link.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    artigo.appendChild(titulo);
    artigo.appendChild(descricao);
    artigo.appendChild(tecnologias);
    artigo.appendChild(link);
    listaProjetos.appendChild(artigo);
  });
}

renderizarProjetos();

const heroImg = document.querySelector(".hero-foto-circulo img");
if (heroImg) {
  heroImg.addEventListener("error", () => {
    heroImg.closest(".hero-foto-circulo")?.classList.add("sem-foto");
  });
}
