export function task6() {
    function grapth() {
        let grapths = {
            name: "you",
            mango: false,
            neighbors: [
                {
                    name: "alice",
                    mango: false,
                    neighbors: [
                        {
                            name: "peggy",
                            mango: false,
                            neighbors: []
                        }
                    ]
                },
                {
                    name: "bob",
                    mango: false,
                    neighbors: [
                        {
                            name: "anuj",
                            mango: false,
                            neighbors: []
                        },
                        {
                            name: "peggy",
                            mango: false,
                            neighbors: []
                        }
                    ]
                },
                {
                    name: "claier",
                    mango: false,
                    neighbors: [
                        {
                            name: "jonny",
                            mango: false,
                            neighbors: []
                        },
                        {
                            name: "tom",
                            mango: true,
                            neighbors: []
                        }
                    ]
                },

            ]
        };
        let searchNeighbors = [...grapths.neighbors];
        const visited = new Set();
        let front = 0;

        while (front < searchNeighbors.length) {
            const neighbor = searchNeighbors[front++];

            // проверяем, был ли визит
            if (visited.has(neighbor.name)) {
                continue;
            }

            // добавили в список
            visited.add(neighbor.name);

            if (neighbor.mango) {
                return `Мы наши манго у ${neighbor.name}`;
            }


            for (const neighbor_ of neighbor.neighbors) {
                if (!visited.has(neighbor_.name)) {
                    searchNeighbors.push(...neighbor.neighbors);
                }
            }


        }

        return "мы не нашли манго";
    }

    function search(graph: TGraph, name: string) {
        const search = [...graph.you];
        const searched = new Set();
        let left = 0;

        while (left < search.length) {
            const element = search[left++];

            if (searched.has(element)) {
                continue;
            }
 
            searched.add(element);

            if (element === name) {
                return `Нашлось у ${name}`;
            } 
 
            if (graph?.[element])
                for (const elementSearch of graph[element]) {
                    if (!searched.has(elementSearch)) {
                        search.push(elementSearch);
                    }
                }
            console.log("search:", search, left);
        }

        return `Не нашлось у ${name} :(`
    }
 
    const graph = {
        "you": ["alice", "bob", "claire"],
        "bob": ["anuj", "peggy"],
        "alice": ["peggy"],
        "claire": ["thom", "jonny"],
    };

    type TGraph = typeof graph;
    // время выполнения O(колличество ребер - 8)
    console.log(search(graph, "peggy"));
}