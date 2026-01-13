const { createApp, ref } = Vue;

const app = createApp({
  // template: `
  //   <h1>{{message}}</h1>
  //   <p>- {{author}}</p>
  // `,
  setup() {
    const message = ref("I'm Batman");
    const author = ref('Stan Lee');
    const changeQuote = () => {
      message.value = "I'm Ironman";
      author.value = 'Tony Stark';
    };
    // setTimeout(() => {
    //   message.value = "I'm Ironman";
    // }, 2000);
    return { message, author, changeQuote };
  },
});

app.mount('#app');
