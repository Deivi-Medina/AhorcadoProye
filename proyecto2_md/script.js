// version 1.0.0

// No borrar ni modificar las constantes y variables que ya están declaradas, ya que son necesarias para el funcionamiento del juego.
// Simplemente comenta las líneas indicadas más abajo una vez hagas las pruebas del funcionamiento del código inicial.

let username = "";

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ------------------- Ejemplo para pedir datos al usuario ----------------------

// Llama a la función getUserInput para obtener la entrada del usuario.
// De esta manera debes pedir datos al usuario durante el juego.
// Simplemente guardarás la respuesta en otra variable para el fin que corresponda.

 // COMENTA esta linea cuando empieces a programar.


// ------------------- Función para pedir datos al usuario ----------------------
// Esta función se encarga de obtener la entrada del usuario a través de la consola. 
// Toma una pregunta como argumento, la muestra al usuario y espera su respuesta. 
// Una vez que el usuario ingresa su respuesta, la función devuelve esa respuesta como una cadena de texto.
function getUserInput(question) {
    return new Promise((resolve) => {
        rl.question(question + " ", (answer) => {
            resolve(answer);
        });
    });
}

//-------------------- Fin del código Espacio Educa ----------------------
 
// Recuerda que debes seguir las instrucciones del proyecto para completar el juego.
// Y no borres el código que ya está escrito, ya que es necesario para el funcionamiento del juego.
// Solo comenta las líneas indicadas más arriba.

// Get ur coffee and Empieza a codear!!

// Declara las variables que necesitas para el juego antes de llamar a la función startGame.

// Luego llama a la función startGame para iniciar el juego.

const palabras = [
  "abanderado", "abastecer", "abstracto", "acetileno", "adquirir", "adverbio", "alquimia", "altramuz", "ambiente", "amortizar",
  "analfabeto", "anatomia", "anquilosar", "antidoto", "aprender", "aquelarre", "archivo", "arrastrar", "asfixiar", "asterisco",
  "atlantico", "autentico", "aventura", "azafata", "bacalao", "balanza", "banquete", "baritono", "biblioteca", "bicicleta",
  "biologia", "bitacora", "blanquear", "bloqueo", "boligrafo", "borrador", "brazalete", "brillante", "burbuja", "caballero",
  "cafeteria", "calabaza", "camuflaje", "cangrejo", "capsula", "carretera", "castillo", "catedral", "centrifuga", "chaqueta",
  "cientifico", "clausula", "cobalto", "comadreja", "complejo", "conquista", "crepusculo", "crucigrama", "cuaderno", "cuarzo",
  "cubierto", "deportivo", "desierto", "destreza", "diamante", "dictadura", "directorio", "discoteca", "drastico", "ejercito",
  "elefante", "embajada", "escorpion", "escritor", "esfuerzo", "esqueleto", "estrella", "exigente", "explorar", "exterior",
  "fantasma", "festival", "flamenco", "fractura", "fragancia", "galaxia", "generoso", "gigante", "gimnasio", "guitarra",
  "hechicero", "historia", "horizonte", "hospital", "izquierda", "jardineria", "jerarquia", "juventud", "kilogramo", "laberinto"
];


const cedula = "33203591";

let palabrasUsadas = [];
startGame();

async function startGame(){
    let getLetras;
    let continuar = true;
    let input;
    let palabraAhorcado;
    let random;
    while(continuar) {
        
    if (palabrasUsadas.length == palabras.length) {
        console.log('Ha completado el juego. puede salir del juego');
        continuar= false;
        return;
    }
    
      input = await getUserInput(' introduce cualquier cosa para jugar y si quieres salir pon la cedula');
      let vidas = 3;  
        if (input == cedula || getLetras== cedula) {
            console.log('ha salido del juego')
            continuar = false;
        } else { 
            do {
                random = Math.floor(Math.random() * palabras.length)
                palabraAhorcado = palabras[random];
                } while (palabrasUsadas.includes(palabras[random]));

                palabrasUsadas.push(palabras[random]);
                console.log(palabraAhorcado);
                let progreso = palabraAhorcado.split("");
                let  letras = palabraAhorcado.split("").map(() => "_");


                
                while (vidas > 0 && letras.includes("_")) {
                    console.log('Bienvenido al Ahorcado');
                    console.log('Usted tiene', vidas, "vidas");
                    console.log("Palabra: " + letras.join(" "));
                    getLetras = await getUserInput(' introduce una letra');
                    
                    if(progreso.includes(getLetras))
                        for (let i = 0; i < letras.length; i++) {
                    if (getLetras === progreso[i]){
                        letras[i] = getLetras;
                        console.log(letras[i]);
                    }
                    } else {
                        vidas = vidas -1;
                    }
                console.log("Palabra: " + letras.join(" "));
            }
                if (vidas == 3 || vidas == 2 || vidas == 1) {
                    console.log("ha adivinado la palabra"); 
                } else {
                console.log("------------------------------------------------------");
                console.log("ha perdido");
                }
            }
            
            
            
        }
        return rl.close(); // Linea que hace que el programa se cierre una vez termine el juego. No la borres ni comentes.
}

