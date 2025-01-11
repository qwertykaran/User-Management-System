import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import route from "./Routes/userRoutes.js"
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT;
const URL = process.env.MONGODB_URI;
console.log(URL);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));
app.use(cors());

app.get("/",(req,res)=>{
    res.send("Hello");
})
mongoose.connect(URL,{useNewUrlParser:true,useUnifiedTopology:true})
.then(()=>{
    console.log("Connected to MongoDB");
    app.listen(PORT,()=>{
        console.log("Server is running on http://localhost:3000");
    });
})
.catch((err)=>{
    console.log("Error connecting to MongoDB");
})

app.use("/api",route)