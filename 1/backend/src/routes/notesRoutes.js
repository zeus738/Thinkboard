import express from 'express';
import {getAllnotes, updatenotes, deletenotes, createNotes, getNotesByid } from '../controller/notesController.js';
const router = express.Router();

router.get("/" , getAllnotes)
router.get('/:id' , getNotesByid)
router.post('/' , createNotes)
router.put('/:id' , updatenotes)
router.delete('/:id' , deletenotes)

export default router;
//here we export then variable router