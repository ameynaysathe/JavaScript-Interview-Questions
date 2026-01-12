let data = [10, 4, 25, 1, 99, 34]

let max = data[0];
let small = data[0];

for (let i = 0; i < data.length - 1; i++) {
    if(data[i] > max){
        max = data[i]
    }
    if(data[i] < small){
        small = data[i]
    }
}
console.log(max, small);

    