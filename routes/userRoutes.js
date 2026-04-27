import express from 'express';
import {getUsers,getUserById,createUser,updateUser,deleteUser,getStats} from '../controllers/userController.js';

const router = express.Router();

router.get('/', getUsers);
router.get('/stats', getStats);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;