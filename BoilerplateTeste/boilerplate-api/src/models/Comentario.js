import mongoose from "../config/conexao.js"
import SaveDoJogo from "./save.js"

let ComentarioSchema = new mongoose.Schema({
    autor: {
        type: String,
        minlength:[3, "O nome tem que ter no minimo 3 letras"]
    },
    nota: {
        type:Number,
        min: [0, "A avaliação não pode ser negativa"],
        default: 0,
        max: [10, "A avaliação é no maximo até 10"]
    },
    comentario: {
        type: String,
        required: [true, "O comentario é Obrigatorio"],
        maxlength: [1000, "O coemntario te mque ter menosd de 1000 letras"],
        trim: true
    },
    titulo: {
        type: String,
        required: [true, "O Titulo é obrigatorio"],
        trim: true
    }
})

let Comentario = mongoose.model("Comentario", ComentarioSchema)

export default Comentario