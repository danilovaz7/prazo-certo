import { app } from "./app.js";

const PORTA = 3333;

app.listen(PORTA, () => {
  console.log(`Prazo Certo no ar em http://localhost:${PORTA}`);
});