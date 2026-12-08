   import mongoose from "mongoose"
   import dotenv from "dotenv"
   import path from "path"
   import { fileURLToPath } from "url"

   const __dirname = path.dirname(fileURLToPath(import.meta.url))
   dotenv.config({ path: path.resolve(__dirname, "/home/brenohenrique/Projeto/boilerplate-api/boilerplate-api/.env") }) // ajuste o caminho até o .env

   await mongoose.connect(process.env.MONGO_URI, { dbName: "Projeto" })
   console.log("Conectado ao MongoDB")
   export default mongoose