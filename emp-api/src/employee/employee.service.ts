import EmployeeModel from "./employee.model"

export const createEmployee=async(data:any)=>{
    try{
       const employee =  await EmployeeModel.create(data)
         return employee
   
    }
    catch(err)
    {
        if(err instanceof Error)
         throw err
    }
}

export const getAllEmployees=async()=>{
    try{
          const employees = await EmployeeModel.find()
          return employees
        }
    catch(err)
    {
        if(err instanceof Error)
            throw err
    }
}

export const getEmployeeById=async(id:string|undefined)=>{
    try{
          const emp = await EmployeeModel.findById(id)
          return emp
    }
     catch(err)
    {
        if(err instanceof Error)
            throw err
    }
}

export const updateEmployee=async(id:string,data:any)=>{

     try{
      
          const emp = await EmployeeModel.findByIdAndUpdate(id,data,{new:true})
          return emp
    }
      catch(err)
    {
        if(err instanceof Error)
            throw err
    }
}

export const deleteEmployee=async(id:string)=>{
    try{
          const emp = await EmployeeModel.findByIdAndDelete(id)
          return emp
    }
      catch(err)
    {
        if(err instanceof Error)
            throw err
    }
}

export const findEmployee = async (query: string) => {
  try {
    const employees = await EmployeeModel.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
        { department: { $regex: query, $options: "i" } },
        { designation: { $regex: query, $options: "i" } },
      ],
    });

    return employees;
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }

    throw new Error("Failed to find employee");
  }
};