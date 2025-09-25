import express from 'express';
import bodyParser from 'body-parser';
import routes from './routes/router';
import { AppDataSource } from './config/data-source';

const app = express();
app.use(express.json());

app.use(bodyParser.json());
app.use('/api/v1', routes);

AppDataSource.initialize()
  .then(() => {
    console.log("📦 Database connected!");
    app.listen(4000, () => {
      console.log("Lottery Machine Simulator running at http://localhost:4000");
    });
  })
  .catch((error) => console.log("❌ DB connection error:", error));


// app.listen(config.port, () => {
//     console.log(`Lottery Machine Simulator running at http://localhost:${config.port}`);
// });
