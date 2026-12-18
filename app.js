/*
Entregable

Ejercicio independiente aplicado - Instrucciones (Ticket JIRA-211 - Inventario de Biblioteca Web): 
El cliente necesita que inicies la estructura de datos para el módulo de biblioteca del sistema en la rama feature/inventario-libros.
1.	Crea un arreglo llamado inventarioLibros que contenga tres objetos. Cada objeto debe representar un libro con tres propiedades: titulo (String), autor (String) y disponible (Booleano).
2.	El sistema adquiere un nuevo libro. Utiliza un método de arreglo para insertar un nuevo objeto de libro al final del inventario.
3.	El sistema requiere mostrar a los estudiantes solo los libros que pueden llevarse. Utiliza el método filter para crear un nuevo arreglo llamado librosDisponibles que contenga solo los libros donde disponible sea true.
4.	Elige el primer libro del arreglo librosDisponibles y utiliza Desestructuración para extraer su titulo y autor. Imprime en consola un mensaje de recomendación usando esas variables.

Criterios de logro esperados:
•	Sintaxis correcta de llaves y corchetes (anidación de objetos dentro de un arreglo).
•	Uso inmutable del método filter almacenando su retorno en la constante librosDisponibles.
•	Desestructuración aplicada correctamente sin arrojar undefined.
•	Integración mediante PR en GitHub sin errores de linting.*/

const inventarioLibros = [
    {
        titulo: "Cien años de soledad",
        autor: "Gabriel Garcia Marquez",
        disponible: true
    },
    {
        titulo: "El diario de Ana Frank",
        autor: "Ana Frank",
        disponible: false
    },
    {
        titulo: "El terror de Sexto B",
        autor: "Yolanda Reyes",
        disponible: true        
    }
]

let opcion = 0
do {
    alert("Bienvenido al sistema")
    let opcion_ingresada = parseInt(prompt("Ingrese la opción que desee: \n1. Agregar un libro \n2. Ver libros disponibles \n3. Salir"))
    opcion = opcion_ingresada + opcion
    switch (opcion) {
        case 1:
            let nombre_libro_ingresado = prompt("Ingrese el nombre del libro")
            let autor_libro_ingresado = prompt("Ingrese el nombre del autor")
            let esta_disponible_libro_ingresado = parseInt(prompt("¿El libro esta disponible? \n1. Si \n2. No"))
            switch (esta_disponible_libro_ingresado) {
                case 1:
                    esta_disponible_libro_ingresado = true
                    break;
                case 2:
                    esta_disponible_libro_ingresado = false
                    break;
                default:
                    alert("Ingrese una opción valida")
                    break;
            }
/*             console.log(esta_disponible_libro_ingresado); */
            agregarLibro(nombre_libro_ingresado, autor_libro_ingresado, esta_disponible_libro_ingresado)
            opcion = 0
            break;
        case 2:
            const librosDisponibles = inventarioLibros.filter(libro => libro.disponible)
            console.log(librosDisponibles);
            const [{titulo, autor}] = librosDisponibles
            alert(`Libros disponibles recomendados: ${titulo} de ${autor}`)
            opcion = 0
            break;
        case 3:
            alert("Gracias por usar el sistema")
            break;
    
        default:
            alert("Ingrese una opción valida")
            break
    }
} while (opcion != 3);

console.log(inventarioLibros );

function agregarLibro(nombre_libro, autor_libro, disponibilidad_libro){
    inventarioLibros.push({titulo: nombre_libro, autor: autor_libro, disponible: disponibilidad_libro})
}