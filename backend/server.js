import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';
import bcrypt from 'bcrypt';
import { connectDB } from './config/db.js';








// app config
const app = express();
const port = 4000;



// middleware
app.use(express.json());
app.use(cors());

// db connection

connectDB();



app.get("/",(req,res)=>{
    res.send("Hello from server");
})

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})

// mongodb+srv://SHREK:SHREKxENRYU@cluster0.szhxdam.mongodb.net/?appName=Cluster0