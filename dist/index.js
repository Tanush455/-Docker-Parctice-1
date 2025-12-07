import express from 'express';
import prisma from './lib/primsa.js';
const app = express();
app.get("/", async (req, res, next) => {
    const data = await prisma.user.findMany();
    res.json({
        message: "get endpoint",
        data
    });
});
app.post("/", async (req, res, next) => {
    await prisma.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random.toString(),
            email: Math.random.toString(),
        }
    });
    res.json({
        message: "post endpoint"
    });
});
app.listen(3000, () => {
    console.log("port started on 3000");
});
//# sourceMappingURL=index.js.map