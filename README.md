# Classificador de Nível de Herói

Projeto desenvolvido como parte de um desafio prático da **DIO (Digital Innovation One)**, com o objetivo de aplicar conceitos fundamentais de lógica de programação utilizando JavaScript.

O programa solicita o nome de um herói e sua quantidade de experiência (XP) via terminal e, com base nesse valor, classifica o herói em um nível específico.


##  Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando **JavaScript** com execução em ambiente **Node.js**, fazendo uso do módulo nativo `readline` para entrada de dados pelo terminal.


##  Objetivo do Desafio

Criar um sistema simples que utilize variáveis, operadores, estruturas de decisão e interação com o usuário para classificar o nível de um herói de acordo com sua experiência (XP).

A classificação segue a regra abaixo:

- XP até 1000 → Ferro  
- XP entre 1001 e 2000 → Bronze  
- XP entre 2001 e 5000 → Prata  
- XP entre 5001 e 7000 → Ouro  
- XP entre 7001 e 8000 → Platina  
- XP entre 8001 e 9000 → Ascendente  
- XP entre 9001 e 10000 → Imortal  
- XP acima de 10000 → Radiante  


##  Funcionamento do Programa

O usuário informa:
1. O nome do herói
2. A quantidade de XP atual

O programa valida se o valor de XP é positivo e, em seguida, determina o nível correspondente, exibindo a mensagem final no formato: 
"O herói de nome {nome} está no nível de {nível}"

Caso o usuário informe um valor negativo de XP, o sistema exibe uma mensagem de erro.


## Como Executar o Projeto

Certifique-se de ter o **Node.js** instalado em sua máquina.

1. Clone este repositório:
```bash
git clone https://github.com/MarcoSpecian/Classificador-de-Nivel-de-Heroi.git
```

2. Acesse a pasta do projeto

3. Execute o arquivo:
```bash
node index.js
```


