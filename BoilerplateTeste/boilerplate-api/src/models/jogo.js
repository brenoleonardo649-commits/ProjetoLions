import mongoose from "../config/conexao.js"
import SaveDoJogo from "./save.js"

let jogoSchema = new mongoose.Schema({
    empresa: {
        type: String,
        minlength:[3, "O nome da empresa tem que ter no minimo 3 letras"]
    },
    categoria: {
        type:String,
        enum: {
            values: ["Ação", "Aventura", "RPG", "Esportes", "MOBA", "simulação", "Puzzle"]
        },
        required: [true, "A categoria do jogo é necessario"],
    },
    plataforma: {
        type: String,
        enum: {
            values: ["PC", "PlayStation", "XBOX", "Nintendo", "Mobile", "Navegador"]
        },
        required: [true, "A Plataforma que roda o jogo é necessaria na descrição do jogo "],
    },
    nome: {
        type: String,
        required: [true, "Nome é Obrigatorio"],
     },
    descricao: {
        type: String,
        required: [true, "A descrição é obrigatoria"],
    },
    comentarios: {
        id: {
            type: String,
        }
    },
})

let jogo = mongoose.model("Jogo", jogoSchema)
export default jogo