export function task5() {
    function getHashTable(name: string, value: string | number) {
        const map = new Map([[name, value]]);
        return map;
    }

    const hashtTable = getHashTable("avocado", 12.00);
    hashtTable.set("banana", 11.00);

    function checkVoter(point: number) {
        const map: Map<string, {
            name: string;
            date: string;
        }> = new Map();

        return function (name: string) {
            if (map.get(name)) {
                return name + " уже был на участке №" + point + " время:" + map.get(name).date;
            } else {
                map.set(name, {
                    name,
                    date: new Date().toISOString(),
                });
                return name + " проголовал №" + point;
            }
        }
    }
    // const voted = checkVoter(1);
    // console.log(voted("Игорь"));
    // console.log(voted("Влад"));
    // console.log(voted("Игорь"));

 
 
 

    
}