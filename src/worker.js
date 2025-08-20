import { Worker } from "bullmq";
import { connection } from "./config/redis";

const worker = new Worker('myqueue',
    async (job) => {
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log("Imagem processada", job.data.name)
    }, {
    connection
})

worker.on('completed', (job) => {
    console.log('Jobs concluído: ', job.data.name)
})