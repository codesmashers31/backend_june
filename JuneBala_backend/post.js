import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

app.post('/user', (req, res) => {
  const userdata = req.body;
  //console.log(userdata);

  res.json({msg:'this is post',
    data:userdata
  })
  
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});