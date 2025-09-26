export function task2() {
    // Сортировка выбором
    // функция поиска наименьшего элемнта массива 0 = (n2);
    function smallest(arr: number[]) {
        let smallest = arr[0];
        let smallestIndex = 0;

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] < smallest)  {
                smallest = arr[i];
                smallestIndex = i;
            }
        }

        return smallestIndex;
    }

    function selectionSort(arr: number[]) {
        let sorted = new Array(arr.length);
        const n = arr.length;

        for (let i = 0; i < n; i++) {
            const idxSmall = smallest(arr)
            sorted[i] = arr[idxSmall];
            arr.splice(idxSmall, 1)
        }

        return sorted;
    }

    console.log(selectionSort([1, 2, 3, 4, 6, 7, 10, 5]));

   
}