export function task1() {
    // Бинарный поиск 
    // Для поиска числа применяем | log_2_8 = 3 | т.к. 2*2*2
    // бинарный поиск работает с отсортированным списком
    // Формула Kmax = [log2(n+1)]
    // n - колл-во элементов
    // 

    // Дан массив чисел, нужно сделать поиск и найти число 
    function binary(lists: Array<number>, value: number) {
        let start = 0; 
        let end = lists.length - 1;
        let count = 0;
        const maxLog = (value: number) => Math.floor(Math.log2(value)) + 1;
 
 
        while (start <= end) {
            count++;
            const middle = Math.ceil((start + end) / 2);
            const guess = lists[middle];

            if (value === guess) {
                return {
                    value: guess,
                    count,
                    attempts: maxLog(value),
                }
            } else if (value > guess) { // больше
                start = middle + 1;
            } else { // меньше
                end = middle - 1
            }
        }

        return {
            value: NaN,
            count,
            attempts: maxLog(value),
        };
    }

    console.log(binary(new Array(1000000).fill(0).map((_, i) => i), 1000000));
    // Задача: Имеется отсортированный список из 128 имен, и вы ищете в нем
    // зна­чение методом бинарного поиска. Какое максимальное количество 
    // проверок для этого может потребоваться?
    // Ответ: log128 = 7 (7 * 7 * 7 * 7 * 7 * 7 * 7)


    // Предположим, размер списка увеличился вдвое. 
    // Как изменится мак­симальное количество проверок?
    // log256 = 8 

   
}