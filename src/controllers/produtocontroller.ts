import { produtomodel, produtomodel } from './../models/produtomodel';
import { Request } from "express";

import { produtomodel } from "../models/produtomodel"; 

const produtomodel = new produtomodel()


export const getprodutos = 
async(req: Request,res: Response)=>{
    


    try {
const produtos = await produtomodel.getAll();
    }catch (error) {
        res.status(500).json({message: 'error ao buscar produtos', error})
    }
}