// Elementos html
const tarea = document.querySelector("#tarea")
const boton = document.querySelector("#boton")
const contenedorLista = document.querySelector("#tareas")
let tareas = [];

 

// Eventos
boton.addEventListener("click", agregarTarea)








// Funciones

function agregarTarea(){
    const texto = tarea.value.trim()

    if(texto === "") return alert("Escribe una tarea!")

    const nuevaTarea = {
        id: Date.now(),
        tarea: texto
    }

    tareas.push(nuevaTarea)
    renderizarTareas()
    limpiarInput()
}



// Funcion que limpia el html cada vez que se agrega una tarea
function limpiarInput(){
    tarea.value = ""
}


// Funcion que agrega las tareas 
function renderizarTareas() {
    contenedorLista.innerHTML = "" 
    
    tareas.forEach(t => {
        const lista = document.createElement("li")

        const texto = document.createElement("span")
        texto.textContent = t.tarea

        // Boton de tarea  completada

        const botonCompletado = document.createElement("span");
        botonCompletado.classList.add("botonCompletado");
        botonCompletado.textContent ="✔️";

        // Boton de borrar
        const botonBorrar = document.createElement("span")
        botonBorrar.classList.add('botonBorrar')
        botonBorrar.textContent = "❌"
        

        // Evento para borrar
        botonBorrar.addEventListener("click", () => borrarTarea(t.id))
        botonCompletado.addEventListener('click',()=> tareaCompletada(texto))

        lista.appendChild(texto)
        lista.appendChild(botonCompletado)
        lista.appendChild(botonBorrar)

        contenedorLista.appendChild(lista)
    });
  
}

function borrarTarea(id){
    tareas = tareas.filter(t => t.id !== id); 
    renderizarTareas(); 

    
}

function tareaCompletada(texto){
    texto.classList.add("linea")

}
