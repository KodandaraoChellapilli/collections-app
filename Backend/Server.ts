import express, { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const app = express();

app.get('/protected', (req: Request, res: Response) => {
  res.send('Protected route works!');
});

app.post('/post', (req: Request, res: Response) => {
    res.json({ message: 'post successful'});
});

app.post('/login', (req: Request, res: Response) => {
    const user = { id: 1 , Name: 'Eswar', gmail:'eswar@gmail.com'}; // Dummy user
   jwt.sign({ user }, 'secretkey', (err: Error | null, token: string | undefined) => {
    if (err) {
    return res.status(500).json({ message: 'Error generating token' });
  }
  res.json({ token});
    });

});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
