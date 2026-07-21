/* importar las funciones necesarias de Vue */
const { createApp, ref, computed } = Vue;
/* Importar obejto */
import originalPhrases from "./datos.js";

/* crear la aplicación en Vue */
const app = createApp({
  
  /* 
  template: `
  <h1>{{message}}</h1>
  <p>{{name}}</p>`,
   */

  setup() {
    /* ref = permite crear una variable reactiva */
    const showAuthor = ref(true);
    const phrases = ref(originalPhrases)
    const totalPhrases = computed(() => phrases.value.length);
    const message = ref("");
    const author = ref("");

    /* Funcion para oculta o mostrar el autor de las frases */
    const toggleAuthor = () => {
      showAuthor.value = !showAuthor.value;
    };

    /* Funcion para agregar una nueva frase */
    const addPhrase = () => {
      if (message.value === "" || author.value === "") {
        alert("Ingresar valores para ambos campos");
        return;
      }
      phrases.value.push({ phrase: message.value.trim(), author: author.value.trim() });
      message.value = "";
      author.value = "";
    };

    return {
      phrases,
      showAuthor,
      totalPhrases,
      message,
      author,
      toggleAuthor,
      addPhrase,
    };
  },
});

/* Montar la aplicación en HTML*/
app.mount("#app");
