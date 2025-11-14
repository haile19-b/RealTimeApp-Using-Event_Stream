import express from "express";
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();

const PORT = process.env.PORT || 8000

const app = express();

app.use(cors());

app.get("/",(req,res)=>{
  return res.status(200).json({
    message:"Hello!, this the trial of Server-Sent Event or Envent Stream!",
    success:true
  })
})

app.get("/event-stream",(req,res)=>{

  res.setHeader("Content-Type", "text/event-stream");

  const interval = setInterval(()=>{
    res.write(`data:"Hello World!" \n\n`)
  }, 3000)

  setTimeout(()=>{
    res.end()
  },15000)

  req.on("close",()=>{
    clearInterval(interval)
    console.log("user is disconnected !")
  })

})

app.listen(PORT,()=>console.log(`Server Running on http://localhost:${PORT}`))