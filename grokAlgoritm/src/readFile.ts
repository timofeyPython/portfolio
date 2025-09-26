import fs from "node:fs";
import path from "node:path";

export function readBigFile() {
    if (false) {
        const file = path.join(__dirname, "text.log");
        const file2 = path.join(__dirname, "text2.log");
        const file3 = path.join(__dirname, "text3.log");

        // Читаем кусками
        const rs = fs.createReadStream(file, {highWaterMark: 256 * 1024});
        // Пишем кусками
        const ws = fs.createWriteStream(file2);
        const ws3 = fs.createWriteStream(file3);

        // ipe автоматически обрабатывает backpressure: если запись не успевает, чтение приостанавливается. 
        // Это работает даже для 10+ ГБ без переполнения памяти.
        rs.pipe(ws)

        let bytes = 0;
        const t0 = Date.now();

        // читаем файл по кусочкам, делаем манипуляции
        rs.on("data", (chunk) => {
            bytes += chunk.length;
            console.log("bytes", bytes.toString().length);
        });


        // при завершении манипуляций выводим инфу
        rs.on("end", () => {
            const mb = (bytes / 1024 / 1024).toFixed(1);
            console.log(`прочиталось ${mb}mb за ${Date.now() - t0} ms`);
        })

        rs.on("error", (e) => console.log("read error", e));
    }
}