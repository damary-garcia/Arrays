
// Forma 1 de crear un array
const numeros = [10, 20, 30, 40, 50];


// Forma 2 de crear un array
const meses = new Array('Enero', 'Febrero', 'Marzo');

// Para conocer el indice
// console.table(numeros);

const deTodo=['Hola', 10, null, true, {nombre: 'juan', trabajo: 'Programador'}, [1,2,3]];
// console.table(deTodo);

// Mostrar un valor
// console.log(deTodo[3]);

// Para acceder a un valor de un objeto dentro del array
// console.log(deTodo[4].trabajo);

// Para acceder a un valor de un array dentro del array
// console.log(deTodo[5][1]);

// Modificar un valor
numeros[1]=80
// console.log(numeros);

// Agregar un valor al final
meses.push('Abril');
// console.log(meses);

// eliminar el último
meses.pop();
// console.log(meses);

// Eliminar el primer elemento
meses.shift();
// console.log(meses);

// Agregar un elemento al inicio
meses.unshift('Enero')
// console.log(meses);

// Para mostrar un dato en una sola lines sin hacer un console log para cada uno 

for(i=0;i<meses.length; i++){
    // console.log(meses[i]);
    
}


// Agregar datos al centro del array
numeros.splice(2,0,100)
// El primero ees el indice de pocición, el segundo el numero de indices a eliminar y el último en valor que se va a agregar
// console.log(numeros);

// Imprimir el primer y el último día de la semana
const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
let primer = dias[0];
let último = dias[dias.length - 1];
console.log(último);





