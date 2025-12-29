import Customer from "../models/customerModel.js";

export const createCustomer = async(req,res)=>{
    try{
    const customer = await Customer.create(req.body);
    res.status(201).json({message:"customer created"});
    }
    catch(error){
          res.status(500).json({message:error.message});
    }
};
export const getCustomer = async(req,res)=>{
    try{
const customers = await Customer.find();
res.status(200).json(customers);
    }
    catch(err)
    {
        res.status(500).json({message:err.message});
    }
};
export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const udateCustomer = async(req,res)=>{
    try{
const updated = await Customer.findByIdAndUpdate(req.params.id,req.body,{new:true});
  if (!updated) return res.status(404).json({ message: "Customer not found" });
    res.status(201).json({message:"customer details updated"});
}
    catch(err)
    {
        res.status(500).json({message:err.message});
    }
};

export const deleteCustomer = async (req, res) => {
  try {
    const deleted = await Customer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Customer not found" });
    res.status(201).json({ message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};