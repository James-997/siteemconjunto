const noticias = document.querySelectorAll("#carrossel .noticia");
const anterior = document.querySelector("#anterior");
const proximo = document.querySelector("#proximo");
const contador = document.querySelector("#contador");
const formContato = document.querySelector("#formContato");
const mensagemFormulario = document.querySelector("#mensagemFormulario");

let indiceAtual = 0;

function mostrarNoticia(novoIndice) {
    if (novoIndice >= noticias.length) {
        novoIndice = 0;
    } else if (novoIndice < 0) {
        novoIndice = noticias.length - 1;
    }

    indiceAtual = novoIndice;

    noticias.forEach(function (noticia, indice) {
        noticia.hidden = indice !== indiceAtual;
    });

    contador.textContent =
        "Notícia " + (indiceAtual + 1) + " de " + noticias.length;
}

if (proximo) {
    proximo.addEventListener("click", function () {
        mostrarNoticia(indiceAtual + 1);
    });
}

if (anterior) {
    anterior.addEventListener("click", function () {
        mostrarNoticia(indiceAtual - 1);
    });
}

if (formContato) {
    formContato.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const tipo = document.querySelector("#tipo").value;
        const mensagem = document.querySelector("#mensagem").value.trim();

        if (!nome || !email || !tipo || !mensagem) {
            mensagemFormulario.textContent = "Preencha todos os campos antes de enviar.";
            mensagemFormulario.style.color = "#b42318";
            return;
        }

        mensagemFormulario.textContent = `Mensagem enviada com sucesso, ${nome}! Em breve entraremos em contato.`;
        mensagemFormulario.style.color = "#1d7f4d";
        formContato.reset();
    });
}

mostrarNoticia(0);
