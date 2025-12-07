import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import prisma from './lib/primsa.js';

const app = express();


app.get("/",async(req:Request,res:Response,next:NextFunction) => {
    const data = await prisma.user.findMany();
    res.json({
        message: "get endpoint",
        data
    })
});

app.post("/",async(req:Request,res:Response,next:NextFunction) => {
    await prisma.user.create({
        data:{
            username: Math.random().toString(),
            password: Math.random.toString(),
            email: Math.random.toString(),
        }
    });

    res.json({
        message: "post endpoint"
    })
})
app.listen(3000,() => {
    console.log("port started on 3000")
})