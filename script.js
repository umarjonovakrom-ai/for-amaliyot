let pupils = [
    { firstname: "Ali", age: 20 },
    { firstname: "Vali", age: 17 },
    { firstname: "Salim", age: 18 },
    { firstname: "G'ani", age: 15 },
    { firstname: "Toshmat", age: 22 }
];

let katta = []; // 18 va undan kattalar
let kichik = []; // 18 dan kichiklar

for (let i = 0; i < pupils.length; i++) {
    if (pupils[i].age >= 18) {
        katta.push(pupils[i]);
    } else {
        kichik.push(pupils[i]);
    }
}

console.log("18 va kattalar:", katta);
console.log("18 dan kichiklar:", kichik);