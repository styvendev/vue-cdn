const { createApp, ref } = Vue; // importar las funciones necesarias de Vue

// crear la aplicación Vue
const app = createApp({
  // template: `
  //   <h1>{{message}}</h1>
  //   <p>{{name}}</p>`,

  setup() {
    const message = ref("Hola, Vue!"); // crear una variable reactiva
    const name = ref("styvendev");

    const updateMessage = () => {
      message.value = "¡Bienvenido a Vue 3!";
      name.value = "Styven Castro";
    };
    // setTimeout(() => {
    //   message.value = "¡Bienvenido a Vue 3!";
    //   name.value = "Styven Castro";
    // }, 2000);
    return { message, name, updateMessage };
  },
});

app.mount("#app"); // montar la aplicación
