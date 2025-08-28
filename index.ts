import express, { Express } from "express";
import * as database from "./config/database";
import dotenv from "dotenv";
import mainV1Routes from "./api/v1/routes/index.route";
import cors from "cors";

dotenv.config();

database.connect();

const app: Express = express();
const port: number | string = process.env.PORT || 3001;

// var corsOptions = {
//   origin: 'http://example.com',
//   optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
// }
// app.use(cors(corsOptions));

app.use(cors());

// parse application/json sử dụng cái này là ko cần sài body-parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// End parse application/json sử dụng cái này là ko cần sài body-parser

mainV1Routes(app);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
