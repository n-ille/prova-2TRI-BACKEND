/*
Instale as bibliotecas e o cliente de API:
npm init
npm i express
Procure pela extensão RapidAPI Client no VSCode.
*/
// Para executar a API no terminal: node index.js
// Link para testar a API: http://localhost:3000/rota
const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) // configura API para usar JSON.
const fs = require('fs') // importa leitura e escrita de arquivos.

// questão 1
app.get("/times", (req, res) => {
    try {
        const dados = JSON.parse(fs.readFileSync("times.json", "utf8"))
        res.status(200).json(dados)
    } catch (erro) {
        res.status(500).json({ resposta: erro.message })
    }
})

// questão 2
app.get("/times/:nome", (req, res) => {
    const nomeTime = req.params.nome
    try {
        const listaTimes = JSON.parse(fs.readFileSync("times.json", "utf8"))
        const timeBuscado = listaTimes.find((t) => t.nome.toLowerCase() === nomeTime.toLowerCase())
       
        if (timeBuscado === undefined) {
            return res.status(404).json({ mensagem: "Time não encontrado" })
        }
       
        res.status(200).json(timeBuscado)
    } catch (erro) {
        res.status(500).json({ resposta: erro.message })
    }
})

// questão 3
app.post("/times", (req, res) => {
    try {
        const timesAtuais = JSON.parse(fs.readFileSync("times.json", "utf8"))
        const dadosNovoTime = req.body
       
        let maiorId = 0
        for (let i = 0; i < timesAtuais.length; i++) {
            if (timesAtuais[i].id > maiorId) {
                maiorId = timesAtuais[i].id
            }
        }
       
        const timeParaAdicionar = {
            id: maiorId + 1,
            nome: dadosNovoTime.nome,
            posicao_ranking_fifa: dadosNovoTime.posicao_ranking_fifa,
            tecnico: dadosNovoTime.tecnico,
            jogadores_destaque: dadosNovoTime.jogadores_destaque,
            regiao: dadosNovoTime.regiao
        }
       
        timesAtuais.push(timeParaAdicionar)
        fs.writeFileSync("times.json", JSON.stringify(timesAtuais, null, 2), "utf8")
        res.status(201).json({ mensagem: "Time cadastrado com sucesso!" })
    } catch (erro) {
        res.status(500).json({ resposta: erro.message })
    }
})

// questão 4
app.delete("/times/:id", (req, res) => {
    const idTime = req.params.id
    try {
        const timesDoBanco = JSON.parse(fs.readFileSync("times.json", "utf8"))
        const posicaoTime = timesDoBanco.findIndex((time) => time.id == idTime)
       
        if (posicaoTime === -1) {
            return res.status(404).json({ mensagem: "Time não encontrado" })
        }
       
        timesDoBanco.splice(posicaoTime, 1)
        fs.writeFileSync("times.json", JSON.stringify(timesDoBanco, null, 2), "utf8")
        res.status(200).json({ mensagem: "Time removido com sucesso!" })
    } catch (erro) {
        res.status(500).json({ resposta: erro.message })
    }
})

// questão 5
app.get("/times/regiao/:regiao", (req, res) => {
    const regiaoBuscada = req.params.regiao
    try {
        const todosTimes = JSON.parse(fs.readFileSync("times.json", "utf8"))
        const timesFiltrados = todosTimes.filter((time) => time.regiao.toLowerCase() === regiaoBuscada.toLowerCase())
       
        if (timesFiltrados.length === 0) {
            return res.status(404).json({ mensagem: "Não existem times dessa região." })
        }
       
        res.status(200).json(timesFiltrados)
    } catch (erro) {
        res.status(500).json({ resposta: erro.message })
    }
})

// Execução da API:
app.listen(port, () => {
    console.log("API rodando na porta " + port)
})
