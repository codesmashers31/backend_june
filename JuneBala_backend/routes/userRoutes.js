import express from 'express';
import { addUser } from '../controllers/userController.js';
//console.log(express);
const router = express.Router();
//console.log('this router con',router);
router.post("/register_user:id", addUser);

//http://localhost:5000/api/users
export default router;