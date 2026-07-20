import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors(
    {
        origin : [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        "http://16.16.141.81:5173"
        // add production url
    ],
    credentials : true,
    }
));

// API ROUTE

app.get('/api/message',(req,res)=>{
    res.json({
        message : "Salam from chaicode server"
    })
});

const PORT = 4000;
app.listen(PORT, "0.0.0.0", ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
});