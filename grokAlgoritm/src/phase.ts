import fs from "node:fs";
import path from "node:path";
import http from "node:http";

export function phase() {
    if (false) {
    console.log("задачки по фазам #1"); // 1

    console.log("start");
    setTimeout(() => console.log("timeout 0 (timers)"), 0); // 5
    setImmediate(() => console.log("immediate (check)")); // 6

    Promise.resolve().then(() => {
        console.log("promise microtask")
        setTimeout(() => console.log("promise timeout"), 0);
    }); // 4

    process.nextTick(() => console.log("nextTick")); // 3

    console.log("end"); // 2
}

if (false) {
    console.log("start"); // 1
 
    fs.readFile(path.join(__dirname, "text.log"), "utf-8", (err, data) => {
        if (err) {
            console.error("Ошибка при чтении", err);
            return;
        }

        console.log("fs.readFile callback (poll)"); // 7

        setImmediate(() => console.log("immediate inside I/O (check)")); // 10
        setTimeout(() => console.log("timeout 0 inside I/O (timers)"), 0); //11

        Promise.resolve().then(() => console.log("promise microtask inside I/O")); // 9
        process.nextTick(() => console.log("nextTick inside I/O")); // 8
    });

    setImmediate(() => console.log("top-level immediate (check)")); // 6
    setTimeout(() => console.log("top-level timeout 0 (timers)"), 0); // 5

    Promise.resolve().then(() => console.log("top-level promise microtask")); // 4
    process.nextTick(() => console.log("top-level nextTick")); // 3

    console.log("end"); // 2
}

if (false) {
 
const PORT = 3000;

const server = http.createServer((req, res) => {
  console.log("\n--- request begin ---"); // 1
  console.log("sync: handle request"); // 2

  process.nextTick(() => console.log("nextTick (request)")); // 3
  Promise.resolve().then(() => console.log("promise microtask (request)")); // 4

  setTimeout(() => console.log("timeout 0 (request) [timers]"), 0); // 5
  setImmediate(() => console.log("immediate (request) [check]")); // 6

  // Эмулируем I/O (чтобы увидеть poll → check)
  fs.readFile(path.join(__dirname, "text.log"), "utf8", () => {
    console.log("fs.readFile callback (request) [poll]"); // 7
    setImmediate(() => console.log("immediate inside I/O (request) [check]")); // 9
    setTimeout(() => console.log("timeout 0 inside I/O (request) [timers]"), 0); // 10

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("ok");
    console.log("--- request end ---"); // 8
  });
});

server.listen(PORT, () => {
  console.log(`server on http://localhost:${PORT}`);
  console.log("curl it: curl http://localhost:3000");
});
}

}