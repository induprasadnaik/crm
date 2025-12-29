import express from "express";
import {createCustomer , getCustomer,getCustomerById,udateCustomer,deleteCustomer} from '../controllers/customerController.js';


const router = express.Router();
router.post("/",createCustomer);
router.get("/",getCustomer);
router.get("/:id",getCustomerById);
router.put("/:id",udateCustomer);
router.delete("/:id",deleteCustomer);
export default router;