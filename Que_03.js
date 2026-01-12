const company = {
    name: "Tech Corp",
    department: {
        name: "Engineering",
        employee: {
            empId: 101,
            role: "frontend Developer"
        }
    }
}

function extract(obj){
for (key in obj){
    if (typeof obj[key] == "object") {
        extract(obj[key])
    }else{
    console.log(key, ":", obj[key]); 
    }
    
}
}
extract(company)