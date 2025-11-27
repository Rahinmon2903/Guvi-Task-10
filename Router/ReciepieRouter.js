import express from "express"
import { createRecepie, deleteRecepie, getById, getdata, updateRecepie } from "../Controller/reciepieController.js";


const router=express.Router();

router.get("/getdata",getdata);
router.get("/getdata/:id",getById);
router.post("/create",createRecepie);
router.put("/update/:id",updateRecepie);
router.delete("/delete/:id",deleteRecepie);

export default router;