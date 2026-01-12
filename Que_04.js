let data = {
    name: "Amey",
    age: 26,
    email: "amey@test.com"
}
// Using Inbuilt method
// let keys = Object.keys(data);
// console.log(keys);

let keys = []
let index = 0;
for (k in data){
    keys[index] = k
    index ++
}
console.log(keys);


