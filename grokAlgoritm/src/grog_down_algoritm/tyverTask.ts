export function tyverTask() {
    // task1
    if (false) {
        // задача вернуть объект, где ключ - первая буква, а значение - массив слов
        const createDictionary = (input: Array<string>) => {
            // const result = {}; // обычный объект
            const result = new Map(); // map

            for (const word of input) {
                const firstLetter = word[0].toLocaleLowerCase();
                // result[firstLetter] ?? (result[firstLetter] = []) обычный объект
                // result[firstLetter].push(word) обычный объект
                result.get(firstLetter) ?? (result.set(firstLetter, [])); // map
                result.get(firstLetter).push(word) // map
            }

            return Object.fromEntries(result);
        };
        console.log(createDictionary(["apple", "banana", "apricot", "blueberry", "cherry"]));
        /*
        {
          a: ["apple", "apricot"],
          b: ["banana", "blueberry"],
          c: ["cherry"]
        }
        */
    }

    // task2
    if (false) {
        // Пропарсить строку так, что составить топ N слов, которые чаще повторяются
        function topFrequencies(input: string, topN: number) {
            // 1
            // шаги приводим к нижнему регистру
            // Выцепляем только слова отрезаем не нужное
            // сортируем и убираем пустые строки
            // получаем массив слов
            const words = input
                .toLocaleLowerCase()
                .split(/[^a-z]/i)
                .filter(Boolean)

            const result: {
                [key: string]: number
            } = {};

            // 2
            // пробегаем по массиву
            // Считаем повторения
            for (const word of words) {
                result[word] = result[word] ? (result[word] + 1) : 1
            }

            // 3
            // сортируем колличеству по возрастанию 
            // возвращаем по N слов

            return Object.fromEntries(
                Object.entries(result)
                    .sort((a, b) => b[1] - a[1])
                    .splice(0, topN)
            );
        }


        const str = `Apple, banana; ORANGE, pear 
        Banana, café, Cafe\u0301, APPLE , melon melon; grape, grape, pear; kiwi, BANANA, apple; `;

        console.log("Топ запросов: ", topFrequencies(str, 3));

        /*
        {
            apple: 3,
            banana: 3,
            pear: 2
        }
        */
    }

    // task3

    if (false) {

        // написать функция sleep
        const asyncSleep = async (delay: number) => {
            return new Promise((res) => setTimeout(res, delay))
        };

        // пример
        const func1 = async () => {
            console.log("start");
            console.time("func");
            await asyncSleep(3000);
            console.timeEnd("func");
            console.log("stop");
        };
        func1();
    }

    // task3

    if (false) {
        const asyncSleep = async (delay: number) => {
            return new Promise((res) => setTimeout(res, delay))
        };

        // пишем свой promise.all
        async function myPromiseAll(promises: Array<() => Promise<unknown>>) {
            // запустим, если переданы функции
            return new Promise((resovle) => {
                let promiseLength = promises.length;
                let resultPromises = new Array(promises.length);

                if (promiseLength === 0) return resultPromises;

                promises.forEach((promise, index) => {     
                    promise().then((val) => {
                        resultPromises[index] = val;
                        if ((--promiseLength) === 0) resovle(resultPromises);
                    })
                });
            })
        }

 
        const func2 = async () => {
            console.log("start");
            console.time("func");
 
            const result = await myPromiseAll([
                () => asyncSleep(1000),
                () => asyncSleep(3000),
                () => asyncSleep(2000),
            ]);

            console.timeEnd("func");
            console.log(result);
        }

        func2();
    }
}

