import express from 'express';
//here we import the the variable router via another variable storing the router varibale in it.
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import ratelimit from './config/upstash.js';
import ratelimiter from './middleware/rate_limiter.js';
import cors from 'cors';
dotenv.config({
    path:'./.env'
});
const app= express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    orirgin : "http://localhost:5173/",//use arrays if there are more than 1 url value
}))//this should be at the top of the others because we call this then the rate limiter

app.use(express.json());//this middleware will parse JSON bodies : req.body
app.use(ratelimiter);

//app.use(cors());//this allows all the request from all the urls or we can also specify the url


//simple custom middle-ware
// app.use((req,res,next)=>{
//     console.log(`The request method is ${req.method} and the the url is ${req.url}`);
//     next();    
// })


app.use('/api/notes' , notesRoutes);

await connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log('Server listening at port', PORT);
    })
});//once wee connect to db then only the app is connected to the port
//middleware


