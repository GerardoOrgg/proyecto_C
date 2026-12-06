import { Router } from "express"; //para crear un conjunto de servicios

const TareasRouter = Router();

const tareas = [
    {
        id:1,
        titulo:"tarea1",
        completada: false
    }
]


let siguienteId = 2;


TareasRouter.get("/",(req,res)=>{
    res.status(200).json(tareas)
});


TareasRouter.get("/:id",(req,res)=>{
    const id = Number(req.params.id)

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({message:"el id debe ser un numero entero positivo"})
    }

    const tarea = tareas.find(tarea => tarea.id === id);

    if(!tarea){
        return res.status(404).json({message: "Tarea no encontrada"})
    }

    res.status(200).json(tarea)
});


TareasRouter.post("/",(req,res)=>{

    const {titulo} = req.body || {}

    if(typeof titulo !== "string" || titulo.trim()===""){
        return res.status(400).json({message:"el titulo es obligatorio y debe ser texto"})
    }


    const nuevaTarea = {
        id: siguienteId,
        titulo: titulo.trim(),
        completada: false
    }

    siguienteId++
    tareas.push(nuevaTarea)

    res.status(201).json(nuevaTarea)
});


TareasRouter.patch("/:id" ,(req,res)=>{
    console.log("peticion recibida")

    const id = Number(req.params.id)


    const {titulo, completada} = req.body || {}

    console.log("informacion de los parametros",id)
    console.log("informacion del body ", titulo,completada)

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({message:"el id debe ser un numero entero positivo"})
    }
    if(typeof titulo !== "string" || titulo.trim()===""){
        return res.status(400).json({message:"el titulo es obligatorio"})
    }
    if(typeof completada !== "boolean"){
        return res.status(400).json({message:"completada es obligatoria y debe ser true o false"})
    }

    const tarea = tareas.find(tarea => tarea.id === id);

    if(!tarea){
        return res.status(404).json({message: "Tarea no encontrada"})
    }


    tarea.titulo = titulo.trim()
    tarea.completada = completada

    res.status(200).json(tarea)
})

TareasRouter.delete("/:id",(req,res)=>{
    const id = Number(req.params.id)

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({message:"el id debe ser un numero entero positivo"})
    }

    const index = tareas.findIndex(tarea => tarea.id === id);

    if(index === -1){
        return res.status(404).json({message: "Tarea no encontrada"})
    }

    const eliminada = tareas.splice(index, 1)

    res.status(200).json({message:"Tarea eliminada", tarea: eliminada[0]})
})

export default TareasRouter;
