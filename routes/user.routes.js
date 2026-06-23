import { Router } from 'express';
import { getUser, getUsers } from '../controllers/user.controller.js';
import authorize from '../middlewares/auth.middleware.js'

const userRouter = Router();

userRouter.get('/', getUsers);

// static parameters: GET /users -> get all users
// dynamic parameters: GET /users/:id -> get user by id
userRouter.get('/:id', authorize, getUser);

userRouter.post('/', (req, res) => res.send({title: 'create new users'}));
userRouter.put('/:id', (req, res) => res.send({title: 'update users'}));
userRouter.delete('/', (req, res) => res.send({title: 'delete user'}));


export default userRouter;