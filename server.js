import express from "express";
import cors from "cors";
const data=["17-05-2006"]
const app=express()

app.use(cors());
app.use(express.json());
app.use(express.static("front"));

app.get("/apis", (req, res)=>{
    

    res.json({
        nome:"Merante",
        idade:data,
        cidade:"Xai-Xai",
        morada:"Bungane",
        natural:"Bungane"
    })

})
app.listen(3001, ()=>{console.log("Rodando...")})