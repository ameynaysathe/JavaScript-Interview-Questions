let data = [2, 4, 6, [10, 20, 30, [300, 500, 700]]];

let flatData = [];

for (let i = 0; i < data.length; i++) {
    if (Array.isArray(data[i])) {
        for (let j = 0; j < data[i].length; j++) {
            if (Array.isArray(data[i][j])) {
                for (let k = 0; k < data[i][j].length; k++) {
                    flatData.push(data[i][j][k]);
                }
            } else {
                flatData.push(data[i][j]);
            }
        }
    } else {
        flatData.push(data[i]);
    }
}

console.log(flatData);

