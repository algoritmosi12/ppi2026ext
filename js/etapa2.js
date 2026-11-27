import {recuperar, generar} from "./sessionStorage.js";
import{redireccion} from "./Rutas.js";
import {relojgeneral} from "./clock.js";

const RESPUESTAS = [
  // Etapa 1
  {
    P1: { A: { t: -40, p: -500 }, B: { t: -35, p: -500 }, C: { t: -60, p: -1500 } },
    P2: { A: { t: -40, p: -500 }, B: { t: -60, p: -1000 }, C: { t: -35, p: 0 } },
    P3: { A: { t: -35, p: -800 }, B: { t: -40, p: -500 }, C: { t: -60, p: -1200 } },
    P4: { A: { t: -60, p: -2000 }, B: { t: -40, p: -500 }, C: { t: -35, p: -200 } },
  },
  // Etapa 2
  {
    P1: { A: { t: -35, p: -200 }, B: { t: -40, p: -500 }, C: { t: -60, p: -2000 } },
    P2: { A: { t: -40, p: -500 }, B: { t: -60, p: -1800 }, C: { t: -35, p: 0 } },
    P3: { A: { t: -40, p: -500 }, B: { t: -35, p: -700 }, C: { t: -60, p: -1000 } },
    P4: { A: { t: -60, p: -2500 }, B: { t: -35, p: -100 }, C: { t: -40, p: -500 } },
  },
  // Etapa 3
  {
    P1: { A: { t: -40, p: -500 }, B: { t: -35, p: -300 }, C: { t: -60, p: -1500 } },
    P2: { A: { t: -35, p: -600 }, B: { t: -40, p: -500 }, C: { t: -60, p: -1000 } },
    P3: { A: { t: -60, p: -1500 }, B: { t: -40, p: -500 }, C: { t: -35, p: -200 } },
    P4: { A: { t: -60, p: -2000 }, B: { t: -35, p: -600 }, C: { t: -40, p: -500 } },
  },
  // Etapa 4
  {
    P1: { A: { t: -35, p: -1000 }, B: { t: -60, p: -3000 }, C: { t: -40, p: -1500 } },
    P2: { A: { t: -60, p: -2500 }, B: { t: -40, p: -500 }, C: { t: -35, p: -300 } },
    P3: { A: { t: -60, p: -1000 }, B: { t: -35, p: 0 }, C: { t: -40, p: -1000 } },
    P4: { A: { t: -40, p: -500 }, B: { t: -60, p: -2000 }, C: { t: -35, p: -200 } },
  },
  // Etapa 5
  {
    P1: { A: { t: -60, p: -3000 }, B: { t: -40, p: -500 }, C: { t: -35, p: -300 } },
    P2: { A: { t: -35, p: -100 }, B: { t: -40, p: -500 }, C: { t: -60, p: -1000 } },
    P3: { A: { t: -35, p: -100 }, B: { t: -60, p: -1500 }, C: { t: -40, p: -500 } },
    P4: { A: { t: -60, p: -2000 }, B: { t: -35, p: -400 }, C: { t: -40, p: -500 } },
  },
  // Etapa 6
  {
    P1: { A: { t: -60, p: -1000 }, B: { t: -40, p: -500 }, C: { t: -35, p: -400 } },
    P2: { A: { t: -35, p: -100 }, B: { t: -40, p: -500 }, C: { t: -60, p: -1000 } },
    P3: { A: { t: -40, p: -500 }, B: { t: -35, p: -500 }, C: { t: -60, p: -1000 } },
    P4: { A: { t: -35, p: -200 }, B: { t: -60, p: -2000 }, C: { t: -40, p: -1500 } },
  },
];

const btnConfirmar = document.getElementById("btnConfirmar");
const nombreUsuario = document.getElementById("nombreUsuario");
const presupuesto = document.getElementById("presupuesto");
const reloj = document.getElementById("reloj");
const partida = recuperar();

if (partida.username) {
    nombreUsuario.textContent = partida.username;
    presupuesto.textContent = "$" + partida.presupuesto;
} else {
   
    redireccion("../index.html");
}

relojgeneral(reloj);

const ETAPA = partida.etapa;

const P = [
    document.getElementsByName("p1"),
    document.getElementsByName("p2"),
    document.getElementsByName("p3"),
    document.getElementsByName("p4"),
];

btnConfirmar.addEventListener("click", (event) => {
    event.preventDefault();

   
    for (let j = 0; j < P.length; j++) {
        let respondida = false;
        for (let i = 0; i < P[j].length; i++) {
            if (P[j][i].checked == true) {
                respondida = true;
            }
        }
        if (!respondida) {
            alert("Responde la pregunta " + (j + 1) + " antes de continuar.");
            return;
        }
    }

   
    for (let j = 0; j < P.length; j++) {
        
        for (let i = 0; i < P[j].length; i++) {
            

            if (P[j][i].checked == true) {
                

                const R = P[j][i].value;
                
                    
                const costo = RESPUESTAS[ETAPA]["P" + (j + 1)][R];
                
                partida.presupuesto += costo.p;
                partida.tiempo += costo.t;
            }
        }
    }

    
    partida.etapa = ETAPA + 1;
    generar(partida);

    
    if (partida.presupuesto <= 0 || partida.tiempo <= 0) {
        redireccion("finalizar.html");
    } else {
        redireccion(btnConfirmar.value);
    }
});