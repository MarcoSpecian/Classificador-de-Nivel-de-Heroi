const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let nome = ""
let xp = 0
let nivel = ""

rl.question("Digite seu nome: ", (nome1) => {
    nome = nome1

    rl.question("Digite seu xp atual: ", (xp1) => {
        if (xp1 >= 0) {
            xp = Number(xp1)

            if (xp <= 1000) {
                nivel = "Ferro"
            }
            else if (xp >= 1001 && xp <= 2000) {
                nivel = "Bronze"
            }
            else if (xp >= 2001 && xp <= 5000) {
                nivel = "Prata"
            }
            else if (xp >= 5001 && xp <= 7000) {
                nivel = "Ouro"
            }
            else if (xp >= 7001 && xp <= 8000) {
                nivel = "Platina"
            }
            else if (xp >= 8001 && xp <= 9000) {
                nivel = "Ascendente"
            }
            else if (xp >= 9001 && xp <= 10000) {
                nivel = "Imortal"
            }
            else {
                nivel = "Radiante"
            }

            console.log("O herói de nome " + nome + " está no nível de " + nivel)

            rl.close()
        }
        else {
            console.log("Não digite valores negativos!")
            rl.close()
        }
    });
});
