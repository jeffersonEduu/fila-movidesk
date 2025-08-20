// import { Queue } from "bullmq";
// import { connection } from "./config/redis.js";
import { planilha } from "./service/spreadsheet.js";

planilha()
console.log("Fila criada com sucesso")
// const imgs = [
//   { name: "img1" },
//   { name: "img2" },
//   { name: "img3" }
// ]

// const myQueue = new Queue('myqueue',
//   { connection }
// );

// const jobsImgs = async (imgs) => {
//   for (const img of imgs) {
//     await myQueue.add('myJob', img)
//   }
// }

// jobsImgs(imgs)


// 0.0.0.0:6379