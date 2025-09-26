export function task4() {
    function sum(lists: number[]) {
        // let result = 0;

        // lists.forEach((list) => {
        //     result+=list;
        // })
        // return result;
        if (lists.length === 0) {
            return 0;
        }

        return lists[0] + sum(lists.splice(1));
    }
    const array = (new Array(1000)).fill(0).map((el, i) => i);
    // console.log(sum(array));
 
    function sumCount(lists: number[]) {
        if (lists.length === 0) {
            return 0;
        }

        return 1 + sumCount(lists.slice(1));
    }

    function maxCount(lists: number[]): number {
        if (lists.length === 1) {
            return lists[0];
        } else {
           const first = lists[0];
           const restMax = maxCount(lists.slice(1));
           return first > restMax ? first : restMax;
        }
    }
 

    // быстрая сортировка с рекурсией
    function quickSort(array: number[]) {
     
        if (array.length < 2) {
            return array;
        }

        const pivotIndex = Math.floor(array.length / 2); // берём середину
 
        const pivot = array[pivotIndex]; // базовый
        const less = array.filter((val, idx)=> pivotIndex !== idx && val <= pivot); // делим на левую часть где база меньше
        const greater = array.filter((val, idx) => pivotIndex !== idx && val > pivot); // делим на правую, где база больше

        return [...quickSort(less), pivot, ...quickSort(greater)]

    }

    const array1 = new Array(5).fill(0).map((e, i) => i+1).reverse();
    console.time("quickSort");
    quickSort(array1);
    console.timeEnd("quickSort");

    console.time("sort");
    array1.sort((a, b) => a - b ? 0 : 1);
    console.timeEnd("sort");

}