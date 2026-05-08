import express from 'express'
import {routerApi} from './routes/routes.js'

const app = express();
const PORT = 3000;

//  Middleware
app.use(express.json());

app.use("/items",routerApi );
//  404 catch-all 
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Start server 
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
