
const Nombres= "alfonso";
console.log("primer nombre " + Nombres);

Nombres= prompt("cual es tu nombre");
console.log("nuevo nombre " + Nombres);

// no puede ejecutarse ya que la variable const no cuenta con la capacidad de redeclararse ni reasignarse 
 
if (false) {
    let edad = 20; // aqui esta la declaracion
    console.log("Dentro del if:", edad); 
}

console.log("Fuera del if:", edad); // aparece que edad no esta definida porque let no tiene hoisting

let cadena = "hola";       // string
let numero = 10;           // number
let booleano = true;       // boolean
let nulo = null;           // null
let indefinido;            // undefined (al no asignarle valor queda undefined)

console.log(typeof cadena);      // "string"
console.log(typeof numero);      // "number"
console.log(typeof booleano);    // "boolean"
console.log(typeof nulo);        // "object" busque en google que esto ya es un error de hace años
console.log(typeof indefinido);  // "undefined

let persona = {
    nombre: "William",
    edad: 20
};

// Array hobbies
let hobbies = ["leer", "programar", "viajar"];


console.log(typeof persona); 
console.log(typeof hobbies);



let numero1 = 5
let numero2 = "10"
let resultado = numero1 + numero2
console.log("El resultado es: " + resultado)  //es una suma de string ya que las reglas dicen que string mas numero es string


let resultado2 = numero1 * numero2
console.log("El resultado es: " + resultado2) // es una multiplicacion de numbers, ya que asi lo dice la relga. string por number es number, o mas bien vuelve el strign a number, de manera implicita



let stringer = "10"
console.log(string(stringer))

let numberedr = 10
console.log(Number(numberedr))

let stringod = ""
console.log(Boolean(stringod))

let hole = "hola"
console.log(Boolean(hola))


console.log(10 === "10"); // false  compara valor y tipo
console.log(10 == "10");  // true  -> compara solo valor


let numerouwu = 7;

if (numerouwu % 2 === 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
}


for (let i = 1; i <= 5; i++) {
    console.log(i);
}

try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("algo slio mal, veneco: " + error.message);
}


function multiplicar(a, b) {
    return a * b;
}
console.log(multiplicar(3, 4)); // 12


const multiplicar = (a, b) => a * b;
console.log(multiplicar(5, 6)); // 30

const saludar = () => "¡Hola a todos!";
console.log(saludar());



let global = "Soy global monda";

function prueba() {
    let local = "Soy local";
    console.log(global); //  funciona
    console.log(local);  //  funciona
}

prueba();

console.log(global); // funciona
console.log(local);  //  Error: local is not defined




let coche = {
    marca: "Toyota",
    mostrarMarca: function() {
        console.log("La marca es " + this.marca);
    }
};

coche.mostrarMarca(); // La marca es Toyota



let frutas = ["Manzana", "Banana"];

frutas.push("Naranja");
console.log(frutas); // "Manzana", "Banana", "Naranja"

frutas.pop();
console.log(frutas); // "Manzana", "Banana"






let numeros = [1, 2, 3];

let duplicados = numeros.map(num => num * 2);
console.log(duplicados); // [2, 4, 6]

let mayores = numeros.filter(num => num > 1);
console.log(mayores); // [2, 3]




let frutas2 = ["Manzana", "Banana", "Naranja"];

frutas2.forEach(fruta => console.log(fruta));

console.log(frutas2.find(fruta => fruta === "Banana"));  // "Banana"
console.log(frutas2.findIndex(fruta => fruta === "Manzana")); // 0








let libro = {
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    mostrarInfo: function() {
        console.log(`"${this.titulo}" de ${this.autor}`);
    }
};

libro.mostrarInfo();






class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}

let animal = new Animal("Tigre");
console.log(animal.saludar()); // Hola soy Tigre





class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre); // llama al constructor de Animal
        this.raza = raza;
    }

    saludar() {
        return `Hola, soy ${this.nombre} y soy un ${this.raza}`;
    }
}

let perro = new Perro("Firulais", "Labrador");
console.log(perro.saludar()); // Hola, soy Firulais y soy un Labrador