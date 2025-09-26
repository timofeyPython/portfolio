import cluster from "node:cluster";
import http from "node:http";
import os from "node:os";

export function clusterApp() {
    const numCPUs = os.cpus().length - 8;

    // смотрим запущен ли процесс, как основной
    if (cluster.isPrimary) {
        console.log(`Master ${process.pid} is running`);

        // создаем воркер по колл-ву ядер
        for (let i = 0; i < numCPUs; i ++) {
            const worker = cluster.fork();
            console.log("запущен worker", worker.id, worker.process.pid);
        }

        // если падает то запускаем
        cluster.on("exit", (worker, code, signal) => {
            console.log(`Worker ${worker.process.pid} died`);
            const newWorker = cluster.fork();
            console.log("запущен новый worker", newWorker.id, newWorker.process.pid);
        });
    } else {
          http.createServer((req, res) => {
            res.writeHead(200);
            res.end(`Hello from worker ${process.pid}\n`);
        }).listen(3000);

        console.log(`Worker ${process.pid} started`)
    }
}