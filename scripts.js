const todosApp = {
  data() {
    return {
      todos: [],
      newtodo: {
        done: false,
      },
    };
  },
  methods: {
    addtodo: function () {
      if (this.newtodo.text) {
        this.todos.push(this.newtodo);
        this.newtodo = {
          done: false,
        };
        localStorage.setItem("todos", JSON.stringify(this.todos));
      } else {
        alert("please enter text ");
      }
    }
  },
   created() {
    this.todos = localStorage.getItem("todos")  ? JSON.parse(localStorage.getItem("todos")): this.todos;
  },
  updated() {
    localStorage.setItem("todos", JSON.stringify(this.todos));
  }
 
};
Vue.createApp(todosApp).mount("#app");
