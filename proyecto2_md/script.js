// version 1.0.0

// No borrar ni modificar las constantes y variables que ya están declaradas, ya que son necesarias para el funcionamiento del juego.
// Simplemente comenta las líneas indicadas más abajo una vez hagas las pruebas del funcionamiento del código inicial.

let username = "";

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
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
  "abanderado",
  "abastecer",
  "abstracto",
  "acetileno",
  "adquirir",
  "adverbio",
  "alquimia",
  "altramuz",
  "ambiente",
  "amortizar",
  "analfabeto",
  "anatomia",
  "anquilosar",
  "antidoto",
  "aprender",
  "aquelarre",
  "archivo",
  "arrastrar",
  "asfixiar",
  "asterisco",
  "atlantico",
  "autentico",
  "aventura",
  "azafata",
  "bacalao",
  "balanza",
  "banquete",
  "baritono",
  "biblioteca",
  "bicicleta",
  "biologia",
  "bitacora",
  "blanquear",
  "bloqueo",
  "boligrafo",
  "borrador",
  "brazalete",
  "brillante",
  "burbuja",
  "caballero",
  "cafeteria",
  "calabaza",
  "camuflaje",
  "cangrejo",
  "capsula",
  "carretera",
  "castillo",
  "catedral",
  "centrifuga",
  "chaqueta",
  "cientifico",
  "clausula",
  "cobalto",
  "comadreja",
  "complejo",
  "conquista",
  "crepusculo",
  "crucigrama",
  "cuaderno",
  "cuarzo",
  "cubierto",
  "deportivo",
  "desierto",
  "destreza",
  "diamante",
  "dictadura",
  "directorio",
  "discoteca",
  "drastico",
  "ejercito",
  "elefante",
  "embajada",
  "escorpion",
  "escritor",
  "esfuerzo",
  "esqueleto",
  "estrella",
  "exigente",
  "explorar",
  "exterior",
  "fantasma",
  "festival",
  "flamenco",
  "fractura",
  "fragancia",
  "galaxia",
  "generoso",
  "gigante",
  "gimnasio",
  "guitarra",
  "hechicero",
  "historia",
  "horizonte",
  "hospital",
  "izquierda",
  "jardineria",
  "jerarquia",
  "juventud",
  "kilogramo",
  "laberinto",
];

const cedula = "33203591";

let palabrasUsadas = [];
startGame();
let victorias = 0;
let derrotas = 0;
async function startGame() {
  let continuar = true;

  while (continuar) {
    if (palabrasUsadas.length === palabras.length) {
      console.log("Has completado todas las palabras del juego, Ganaste");
      break;
    }

    let input = await getUserInput("\nPresiona ENTER para jugar o introduce tu cédula para salir:");

    if (input === cedula) {
      console.log("Ha salido del juego");
      continuar = false;
      break;
    }

    // Selecionar palabra random
    let palabraAhorcado;
    do {
      let random = Math.floor(Math.random() * palabras.length);
      palabraAhorcado = palabras[random];
    } while (palabrasUsadas.includes(palabraAhorcado));

    palabrasUsadas.push(palabraAhorcado);

    // Configuración de la partida
    let progreso = palabraAhorcado.split("");
    let letras = palabraAhorcado.split("").map(() => "_");
    let vidas = 3;

    console.log("\n--- Bienvenido al Ahorcado ---");
    let restantes = palabras.length - palabrasUsadas.length;
    let letraJugada = [];
    console.log("las palabras restantes son:", restantes);
    while (vidas > 0 && letras.includes("_")) {
      console.log("-------------------------------------------");
      console.log("Vidas restantes:", vidas);
      console.log("Usted tiene:", victorias, "victorias");
      console.log("Usted tiene:", derrotas, "derrotas");
      console.log("Palabra: ", letras.join(" "));
      let letraIngresada = await getUserInput("Introduce una letra:");
      letraIngresada = letraIngresada.toLowerCase();

      if (letraIngresada.length !== 1 || !/[a-z]/.test(letraIngresada)) {
        console.log(" introduce una letra valida ");
        continue; // salta al inicio del while
      }

      if (letraJugada.includes(letraIngresada)) {
        console.log("Ya utilizaste la letra", letraIngresada, "Intenta con otra");
        continue; //salta el inicio del while de nuevo
      }

      letraJugada.push(letraIngresada);

      if (letraIngresada == cedula) {
        console.log("\nSaliendo del programa");
        continuar = false;
        break;
      }

      if (progreso.includes(letraIngresada)) {
        console.log("La letra ", letraIngresada, " es correcta.");
        for (let i = 0; i < progreso.length; i++) {
          if (progreso[i] === letraIngresada) {
            letras[i] = letraIngresada;
          }
        }
      } else {
        vidas--;
        console.log(`Incorrecto. Pierdes una vida.`);
      }
    }

    // Resultado
    if (!letras.includes("_")) {
      console.log("\nHas adivinado la palabra: " + palabraAhorcado.toUpperCase());
      victorias++;
    } else {
      console.log("\n------------------------------------------------------");
      console.log("Perdiste amiguito");
      console.log("La palabra era: " + palabraAhorcado);
      derrotas++;
      console.log("------------------------------------------------------");
    }
  }

  return rl.close(); // Se cierra solo cuando el bucle principal termina
}
