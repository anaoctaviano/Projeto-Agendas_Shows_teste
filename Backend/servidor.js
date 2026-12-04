// Imports
import express from "express";
import {fileURLToPath} from "node:url";
import { manipuladorAgendamentos } from "./MANIPULADOR/manipulador.js"

//Configurações
export const app = express();
app.use(express.json());

// Relacionar o Back com o Front

// Caminho para a pasta Frontend
const pastaFront = fileURLToPath(new URL("../Frontend", import.meta.url));

// Arquivos estáticos  da pasta Frontend
app.use(express.static(pastaFront));

// Processar os dados de formulários enviados
app.use(express.urlencoded({extended: true}));

// Rotas

// Rota 1 - Bem Vindo

app.get("/", (req, res) => {
    res.redirect("/pages/index.html");
});

// Rota - Post Agendamento

app.post("/agendar", async (req, res) => {

    try{
        const agendamento = await manipuladorAgendamentos(req.body);
        res.status(201).json({mensagem: "Agendamento realizado com sucesso!"});

    }
    catch(error){

        res.status(400).json({erro: error.message});

        console.log("erro", error);

    }
})

// Funções Auxiliares

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
})