const express = require ("express");
const app = express();
const dbconnect = require(`./Database/DB.connection`);
const router = require("./Routes/auth.route");

app.use(express.json());

http://localhost:4001/api
app.use("/api", router);

app.get('/', (req, res) => {
  const name = process.env.NAME || 'World';
  res.send(`Hello ${name}!`);
});

const port = parseInt(process.env.PORT) || 4001;
app.listen(port, () => {
  console.log(`listening on port http://localhost:${port}`);
  dbconnect();
});