import express from 'express';
import prisma from './lib/primsa.js';
const app = express();
app.get("/", async (req, res, next) => {
    res.send('Hi There');
    await prisma.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random.toString(),
            email: Math.random.toString(),
        }
    });
});
app.listen(3000, () => {
    console.log("port started on 3000");
});
//# sourceMappingURL=index.js.map