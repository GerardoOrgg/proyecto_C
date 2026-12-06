import express from "express";
import cors from "cors";


import TareasRouter from "./service/TareasService.js"; 


const app = express();
app.use(cors());
app.use(express.json());


app.get("/", (req, res) =>{
    res.send("Hola mundo desde mi proyecto express")
})


app.use("/tareas",TareasRouter)

app.use((err, req, res, next) =>{
    if(err.type === "entity.parse.failed"){
        return res.status(400).json({message:"el formato del json no es valido"})
    }
    res.status(500).json({message:"error en el servidor"})
})

export default app;