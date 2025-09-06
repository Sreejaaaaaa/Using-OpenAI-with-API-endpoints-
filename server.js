import express from "express";
import "dotenv/config";
import cors from "cors";

const app=express();
const PORT=8080;

app.use(express.json());
app.use(cors());

app.listen(PORT, () =>{
    console.log(`server running in ${PORT}`);
});

app.post("/test",async(req,res)=>{
    const options={
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages:[{
                role:"user",
                content:req.body.message  //the thing we write in the body will be the Q we ask
            }]
        })
    };
    try{
        const response=await fetch("https://api.openai.com/v1/chat/completions",options);
        const data= await response.json();
        //console.log(data.choices[0].message.content); //reply to the body Q
        res.send(data.choices[0].message.content);
    }
    catch{
        console.log(err);
    }
});
