// const express = require('express')
// const app = express()

import express from 'express';
import userRoute from "./routes/user.route.js";
import pinRoute from "./routes/pin.route.js";
import commentRoute from "./routes/comment.route.js";
import boardRoute from "./routes/board.route.js";
import connectDB from "./utils/connectDB.js";
import cors from 'cors';


const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET","POST","PUT","DELETE"],
    credentials: true,
}));
app.use(express.json());

//connecting database
connectDB();

//route to user home page
app.use("/users", userRoute);
app.use("/pins",pinRoute);
app.use("/comments",commentRoute);
app.use("/boards",boardRoute);

app.listen(3000, ()=>{
    console.log("server is running");
});
