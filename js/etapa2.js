import {recuperar} from "./sessionStorage.js";
import{redireccion} from "./Rutas.js";
const btnConfirmar = document.getElementById("btnConfirmar");
const nombreUsuario = document.getElementById("nombreUsuario");
const reloj = document.getElementById("reloj");
const partida = recuperar();
const p1 = document.getElementsByName("p1");
const p2 = document.getElementsByName("p2");
const p3 = document.getElementsByName("p3");
const p4 = document.getElementsByName("p4");
const presupuesto = document.getElementById("presupuesto");

const p= [p1,p2,p3,p4]

let etapa = 0;

const respuestas = [
    {
        "p1":
            { 
            "A": { "t": -35, "p": -300 }, 
            "B": { "t": -40, "p": -500 }, 
            "C": { "t": -45, "p": -1200 }
         }
    },
    { "p2":
         { "A": { "t": -35, "p": -300 },
          "B": { "t": -40, "p": -500 }, 
          "C": { "t": -45, "p": -1200 } 
        } 
    },
    { "p3": 
        { "A": { "t": -35, "p": -300 },
         "B": { "t": -40, "p": -500 }, 
         "C": { "t": -45, "p": -1200 } 
        }
     },
    { "p4":
         { "A": { "t": -35, "p": -300 },
          "B": { "t": -40, "p": -500 }, 
          "C": { "t": -45, "p": -1200 } 
        }
     }
]



if (partida && typeof partida.username === "string") {
    nombreUsuario.textContent = partida.username;
}

relojgeneral(reloj);

btnConfirmar.addEventListener("click", (event) => {
 event.preventDefault();

    for (let i=0; i < p1.length;i++) {
        if (p1[i].checked==+true){
            let r=p1[i].value
            console.log(respuestas[etapa].p1."a");
            console.log(r);
            partida.presu+=respuestas[etapa].p1.r.p
             partida.tiempo+=respuestas[etapa].p1.r.p
        }
    }


etapa++
presupuesto.textContent = partida.presu;
generar(partida)
   // redireccion(btnConfirmar.value);
});
