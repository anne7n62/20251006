// Lav et kort script der JSONificerer et tal, en streng, en boolsk værdi,
// et objekt og et array og studer hvordan resultatet ser ud.

let tal = 25;

let tekst = "Hej jeg hedder";

let boolean = true;

let objekt = { navn: "Anna", alder: 25 };

let array = ["lars", "mette", "henrik"];

const jsontal = JSON.stringify(tal, null, 2);

console.log("json", json);

const jsontal = JSON.stringify(tekst, null, 2);
const jsontal = JSON.stringify(bolean, null, 2);
const jsontal = JSON.stringify(objekt, null, 2);
const jsontal = JSON.stringify(array, null, 2);
