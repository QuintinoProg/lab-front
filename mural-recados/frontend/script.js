
//referências aos elementos HTML

const listaRecados = document.querySelector("#lista-recados");

const campoTexto = document.querySelector("#texto-recado");

const formulario = document.querySelector("#form-recado");

// função responsável pelo GET

function carregarRecados() {

    fetch("http://localhost:3000/recados")

        .then((resposta) => resposta.json())

        .then((recados) => {

            listaRecados.innerHTML = "";

            recados.forEach((recado) => {

                const item = document.createElement("li");

                item.textContent = recado;

                listaRecados.appendChild(item);

            });

        })

        .catch((erro) => {
            console.log("Erro ao carregar recados:", erro);
        });
}

carregarRecados(); // CHAMADA DA FUNÇÃO

// evento responsável pelo POST

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const texto = campoTexto.value;

    fetch("http://localhost:3000/recados", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            texto: texto
        })
    })

        .then((resposta) => {

            if (resposta.ok) {
                console.log("Recado publicado!");
                campoTexto.value = ""; // Limpa o campo de texto após o envio
                carregarRecados();
            } else {
                console.log("Erro ao publicar recado.");
            }

        });

});

