// Imports
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

// Configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, "..", "BD", "tabela_agendamentos.json");

// Lógica

// Função - ListarTodos

export async function listarTodos() {
    const agendamentos = await fs.readFile(caminhoDados, 'utf-8');
    return JSON.parse(agendamentos);
}

// Função - SalvarTodos

export async function salvarTodos(agendamentos) {
    await fs.writeFile(caminhoDados, JSON.stringify(agendamentos, null, 2), 'utf-8');
}

// Manipular a tabela_agendamentos.json

export async function manipuladorAgendamentos(dados) {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');

    const agendamentos = JSON.parse(conteudo);

    const agendamento = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        nome_evento: dados.nome_evento,
        data_evento: dados.data_evento,
        horario_evento: dados.horario_evento,
        pais: dados.pais,
        cidade: dados.cidade,
        rua: dados.rua,
        numero: dados.numero,
        bairro: dados.bairro,
        duracao_evento: dados.duracao_evento,
        estimativa_publico: dados.estimativa_publico,
        tipo_ambiente: dados.ambiente
    };

    agendamentos.push(agendamento);
    await fs.writeFile(caminhoDados, JSON.stringify(agendamentos, null, 2), 'utf-8');
    return agendamento;
}