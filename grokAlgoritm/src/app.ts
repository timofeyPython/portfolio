import http, { IncomingMessage, ServerResponse } from "node:http";
import { phase } from "./phase";
import { readBigFile } from "./readFile";
import { clusterApp } from "./cluster"
import { serverR } from "./server";
import { grogDownAlgoritm } from "./grog_down_algoritm";
 
const server = http.createServer((req, res)=> {
  res.writeHead(200);
  res.end(`Hello from worker ${process.pid}\n`);
});
const PORT = 2001;

function shutdown() {
    console.log("Процесс node завершён")

    server.close(() => {
        console.log("server closed");
        process.exit(0);
    })

    setTimeout(() => process.exit(1), 5000).unref();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

 

// server.listen(PORT, () => {
//     console.log(`Server, run port ${PORT}`);
// })

// phase();
// readBigFile();
// clusterApp();
// serverR();
grogDownAlgoritm();