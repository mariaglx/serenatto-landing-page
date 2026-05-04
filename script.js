const inputCheck = document.querySelector("#modo-noturno");
const elemento = document.querySelector("body");

inputCheck.addEventListener("click", () => {
    const modo = inputCheck.checked ? "dark" : "light"; // ? clicado, : nao clicado
    elemento.setAttribute("data-bs-theme", modo);
});

const modal = document.getElementById("modalDinamico");

modalDinamico.addEventListener("show.bs.modal", function (event) {
    const cardClicado = event.relatedTarget;

    const titulo = cardClicado.getAttribute("data-bs-title");
    const imagem = cardClicado.getAttribute("data-bs-img");
    const texto = cardClicado.getAttribute("data-bs-text");

    const tituloModal = modal.querySelector("#tituloModal");
    const imagemModal = modal.querySelector("#imagemModal");
    const textoModal = modal.querySelector("#textoModal");

    tituloModal.textContent = titulo;
    imagemModal.src = imagem;
    textoModal.textContent = texto;
});

const offcanvas = document.getElementById("offcanvasDinamico");

offcanvasDinamico.addEventListener("show.bs.offcanvas", function (event) {
    const canvasClicado = event.relatedTarget;

    const listaServicos = [
        { element: "offcanvasTitulo", attribute: "data-bs-title" },
        { element: "opcaoCollapse1", attribute: "data-bs-options1" },
        { element: "opcaoCollapse2", attribute: "data-bs-options2" },
        { element: "opcaoCollapse3", attribute: "data-bs-options3" },
        { element: "textoCollapse1", attribute: "data-bs-text1" },
        { element: "textoCollapse2", attribute: "data-bs-text2" },
        { element: "textoCollapse3", attribute: "data-bs-text3" },
    ];

    listaServicos.forEach((item) => {
        offcanvas.querySelector(`#${item.element}`).textContent = canvasClicado.getAttribute(item.attribute);
    });

    accordionItem3.classList.remove("d-none");
    if (!canvasClicado.getAttribute("data-bs-options3")) {
        accordionItem3.classList.add("d-none");
        F;
    }
});
