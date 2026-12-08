import mongoose from "../config/conexao.js";
import Comentario from "./Comentario.js";
import jogo from "./jogo.js";

let SaveSchema = new mongoose.Schema({
    NomeDoJogo:{
        type: String,
        required: [true, "Informe qual é o jogo"]
    },
        nomeDoArquivo:{
        type: String,
        required: [true, "O Arquivo de save tem que ter nome"]
    },  
    TempoDeJogo : {
        type:Number,
        default: 0,
    },
    memoria: {
        type:Number,
        require: [true, "é necessario saber o quanto de memoria o jogo ocupa"],
        default: 0,
    },
    estencao: {
        type: String,
        required: [true, "Estenção é obrigatoria"],
        minlength: [1, "a estenção tem que ter no minimo uma letra"],
        maxlength: [3, "a estenção tem que ter no maximo 3 letras"],
    }
})

let save = mongoose.model("Save", SaveSchema)
export default save