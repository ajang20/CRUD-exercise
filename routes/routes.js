import express from 'express'
import {getAllItems,getItemById,createNewItem,updateItem,deleteItem} from '../controllers/controllers.js'

export const routerApi = express.Router()

routerApi.get("/",getAllItems );
routerApi.get("/:id",getItemById);
routerApi.post('/',createNewItem)
routerApi.put('/:id',updateItem)
routerApi.delete('/:id',deleteItem)