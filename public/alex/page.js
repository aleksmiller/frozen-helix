import { app, div, el, h1, p } from "/app.js";

app.$root.ac("page");

h1("frozen-helix — Alex's Sandbox");

div("hello world");

p("Let's count to 10.");

el("ul", () => {
    for (let i = 1; i <= 10; i++){
        el("li", "This is item " + i + ".");
    }
});