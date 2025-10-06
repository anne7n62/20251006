// Lav et kort script der JSONificerer et tal, en streng, en boolsk værdi,
// et objekt og et array og studer hvordan resultatet ser ud.

let tal = 25;

let tekst = "Hej jeg hedder";

let boolean = true;

let objekt = { navn: "Anna", alder: 25 };

let array = ["lars", "mette", "henrik"];

const jsontal = JSON.stringify(tal, null, 2);

console.log("json", jsontal);

const jsontekst = JSON.stringify(tekst, null, 2);
const jsonboolean = JSON.stringify(boolean, null, 2);
const jsonobjekt = JSON.stringify(objekt, null, 2);
const jsonarray = JSON.stringify(array, null, 2);
console.log("json", jsontekst);
console.log("json", jsonboolean);
console.log("json", jsonobjekt);
console.log("json", jsonarray);

// Ekstra: med pæn formattering (indent = 2)
console.log("Objekt (formatteret):");
console.log(JSON.stringify(objekt, null, 2));
