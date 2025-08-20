import { axios } from "axios"
// const dotenv = require('dotenv').config({ path: "../../../.env" });

const api_tovs_consulta_sentenca = axios.create({
    baseURL: `${process.env.TOTVS_TBC_REST_API}/api/framework/v1/consultaSQLServer/RealizaConsulta`,
    auth: {
        username: process.env.USUARIO_TBC,
        password: process.env.SENHA_TBC
    }
})

async function getMatriculaAluno(cpf, periodo_letivo, curso) {
    try {

        const result = await api_tovs_consulta_sentenca.get(`/MOVI_INT.003/${process.env.COD_COLIGADA}/G/?parameters=CPF=${cpf};PERIODO=${periodo_letivo};CURSO=${curso}`)

        if (result.data.length === 0) {
            console.log("Aluno não cadastrado nesse curso no RM")
        }

        return result.data

    } catch (error) {
        console.log(error)
        return error
    }
}

module.exports = {
    getMatriculaAluno
}