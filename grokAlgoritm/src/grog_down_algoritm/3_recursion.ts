export function task3() {
    // рекурсия 
    // Ищем ключ
    const box1 = {
        check() {
            return false;
        },
        name: "key",
        box: {
            check() {
                return true;
            },
            name: "key1",
            box: {
                check() {
                    return true;
                },
                name: "ke2",
            }
        }
    }

    interface IBox {
        check(): boolean;
        name: string;
        box?: IBox;
    }

    function box(obj: IBox) {
        if (obj.check()) {
            return obj.name;
        }
        return box(obj.box);
    }

    function factorial(value: number) {
        if (value !== 0)
            return value * factorial((value-1));
        else 
            return 1;
    }

 
}