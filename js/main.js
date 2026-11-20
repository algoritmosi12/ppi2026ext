import {generar} from "./sessionStorage.js";
import {redireccion} from "./Rutas.js";
const username = document.getElementById("usuario");
const btnComenzar=document.getElementById("btnComenzar");
btnComenzar.addEventListener("click",()=>{
    const nombre = username.value.trim();
    if (!nombre) {
        username.focus();
        return;
    }
const datos ={"username": nombre,
    "presu":20000,
    "tiempo": 64800
}
    generar(datos)
    redireccion(btnComenzar.value)
});
username.addEventListener("input", () => {
    btnComenzar.disabled = username.value.trim() === "";
});

