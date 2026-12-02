
// http://localhost:3000 => endereço do servidor Node

const http = require("http");

const recados = [];

const servidor = http.createServer((req, res) => {

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
    }

    const chunks = [];

    req.on("data", (chunk) => {
        chunks.push(chunk);
    });

    req.on("end", () => {

        if (req.method === "GET" && req.url === "/recados") {

            res.writeHead(200, {
                "Content-Type": "application/json; charset=utf-8"
            });

            res.end(JSON.stringify(recados));

            return;
        }

        try {
            const dados = JSON.parse(
                Buffer.concat(chunks).toString("utf8")
            );

            if (typeof dados.texto === "string") {
                console.log("Tipo válido!");
            } else {
                res.writeHead(400, {
                    "Content-Type": "text/plain; charset=utf-8"
                });

                res.end("O texto precisa ser uma string!!");
                console.log("Tipo inválido!!");

                return;
            }

            if (dados.texto.trim() === "") {

                console.log("Preencha o campo!");

                res.writeHead(400, {
                    "Content-Type": "text/plain; charset=utf-8"
                });

                res.end("Preencha o campo!");

                return;

            } else {

                recados.push(dados.texto.trim());
                console.log(recados);

                res.writeHead(200, {
                    "Content-Type": "text/plain; charset=utf-8"
                });

                res.end("Preenchido com sucesso!");

            }

        } catch (erro) {

            console.log(erro.message);

            res.writeHead(400, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            res.end("JSON inválido!");
        }
    });

});

servidor.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
