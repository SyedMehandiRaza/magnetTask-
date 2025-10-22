import express from "express";
const router = express.Router();                                                                                                            
import { createCheckoutSessionController } from "../controller/createCheckout.controller.js";


router.post("/create-checkout-session", createCheckoutSessionController);

export default router;
                                            