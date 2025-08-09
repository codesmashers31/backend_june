import express from 'express';
import userRoutes from './routes/userRoutes.js'
import cors from 'cors';
import connectDb from './config/db.js';
const app = express();
connectDb()
const PORT = 5000;
app.use(cors());
app.use(express.json());//object/array -> json data parse
app.use("/api/users", userRoutes)
app.listen(PORT,()=>console.log(`Server Running at http://localhost:${PORT}`));
