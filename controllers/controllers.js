
import { v4 as uuidv4} from 'uuid'
import { readData,writeData } from './helpers.js';


//getAlltimes 
export const getAllItems = (req,res) => {
  const items = readData();

  res.status(200).json({
    success: true,
    count: items.length,
    data: items,
  });
}

//getItemById
export const getItemById = (req,res) => {
  const items = readData();
  const item = items.find((i) => i.id === req.params.id);

  if (!item) {
    return res.status(404).json({ success: false, message: "Item not found" });
  }

  res.status(200).json({ success: true, data: item });
}



//create New Item 
export const createNewItem = (req,res) => {
  const { name, description } = req.body;
  
  if (!name) {
    return res
      .status(400)
      .json({ success: false, message: "Name is required" });
  }

  const items = readData();

  const newItem = {
    id: uuidv4(),
    name,
    description: description || "",
  };

  items.push(newItem);
  writeData(items);

  res.status(201).json({ success: true, data: newItem });
}




//update item 
export const updateItem = (req, res) => {
  const items = readData();
  const index = items.findIndex((i) => i.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Item not found" });
  }

  // Merge updated properties & preserve the id
  const updatedItem = {
    ...items[index],
    ...req.body,
    id: items[index].id, 
  };

  items[index] = updatedItem;
  writeData(items);

  res.status(200).json({ success: true, data: updatedItem });
}




//delete Item 
export const deleteItem = (req,res) => {
  const items = readData();
  const index = items.findIndex((i) => i.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Item not found" });
  }

  const deleted = items.splice(index, 1)[0];
  writeData(items);

  res.status(200).json({
    success: true,
    message: `Item "${deleted.name}" deleted successfully`,
    data: deleted,
  });
}