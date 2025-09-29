// Solicitar al usuario tres nombres para guardarlos en un array y mostrar cada uno

import { log } from 'console';
import readline from 'readline'

const rl= readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// let nombres= [];

// rl.question("Ingresa el primer nombre: ", (nombre1)=>{
//     nombres.push(nombre1);

//     rl.question("Ingresa el segundo nombre: ", (nombre2)=>{
//     nombres.push(nombre2);

//     rl.question("Ingresa el tercer nombre: ", (nombre3)=>{
//     nombres.push(nombre3);

//     console.log("Los nombres ingresados son: ");
//     console.log("Primer nombre: ", nombres[0]);
//     console.log("Segundo nombre: ", nombres[1]);
//     console.log("Segundo nombre: ", nombres[2]);

//     rl.close();
    
// })
// })
// })

// console.log(nombres);

// const notas=[];

// rl.question("Ingresa la primer nota: ",(nota1)=>{
//     notas[0]=parseInt(nota1);

//     rl.question("Ingresa la segunda nota: ", (nota2)=>{
//         notas[1]=parseInt(nota2);

//         rl.question("Ingresa la tercer nota: ", (nota3)=>{
//         notas[2]=parseInt(nota3);

//         const promedio = (notas[0]+notas[1]+notas[2])/3;
//         console.log(`El promedio es: ${promedio}`);
        
//         rl.close();
//         })

//     })
// })


// Ejercicio3


const temperaturas=[];

rl.question("Ingresa la primer temperatura: ",(tem1)=>{
    temperaturas[0]=parseInt(tem1);

    rl.question("Ingresa la segunda temperatura: ", (tem2)=>{
        temperaturas[1]=parseInt(tem2);

        rl.question("Ingresa la tercer temperatura: ", (tem3)=>{
        temperaturas[2]=parseInt(tem3);


            let max =Math.max(temperaturas[0],temperaturas[1],temperaturas[2]);
            console.log(`La temperatura mayor es ${max}`);
            

        rl.close();
        })

    })
})




