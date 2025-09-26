export function task7() {
    // 4 шага
    // Найти узел с наименьшей стоимостью
    // Проверить, существует ли более дешевый путь к соседям этого узла, и если существует, обновить их стоимости.
    // Повторять, пока это не будет сделано для всех узлов графа.
    // Вычислить итоговый путь (об этом в следующем разделе! ).
    function graph1() {
        // рисуем графы
        const graph = {};
        graph["start"] = {};
        graph["start"]["a"] = 6;
        graph["start"]["b"] = 2;

        graph["a"] = {};
        graph["a"]["fin"] = 1; 
        graph["b"] = {};
        graph["b"]["a"] = 3;
        graph["b"]["fin"] = 5;
        graph["fin"] = {};

        // стоимость costs
        const infit = Infinity;
        const costs = {};
        costs["a"] = 6;
        costs["b"] = 2;
        costs["fin"] = infit;

        // родители parents
        const parents = {};
        parents["a"] = "start";
        parents["b"] = "start";
        parents["in"] = null;
        
        // обработанные узлы/ребра
        const processed = [];

        function findLowestCostNode(costs: {[key: string]: number | null}) {
            let min: number = Infinity;
            let key_ = "";

            for (const key in costs) {
               if (costs[key] && costs[key] < min) {
                    min = costs[key];
                    key_ = key;
               }

            }
            return key_;
        }

        // найти узел с наименьшой стоимостью
        let node = findLowestCostNode(costs);
    
        while (node !== null) {
            // получаю стоимость узла
            const cost = costs[node];
            // соседи узла
            const neighbors = graph[node];
   
            for (const costN in neighbors) {
                // вычисляем у каждого узла вес
                const newCost = cost + neighbors[costN];
      
                if (costs[costN] > newCost) {
                    costs[costN] = newCost;
                    parents[costN] = node;
                    console.log("costs", costs);
                    console.log("parents", parents);
                }
            }
            
  
            node = null;
            // processed.push(node);
            // node = findLowestCostNode(costs);
        }

 
  
        return node;
    }

    graph1();

}