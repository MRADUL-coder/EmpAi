import { Request, Response } from "express";
import { createEmployee, deleteEmployee, getAllEmployees, getEmployeeById, updateEmployee } from "./employee.service";

export const createEmployeeController=async (req:Request,res:Response)=>{
    try{
        
          const employee = await createEmployee(req.body)
          res.status(200).json({
            success:true,
            message:"Employee created !",
            data:employee
          })
    }
    catch(err)
    {
       if (err instanceof Error)
       {
        res.json({
            success:false,
            message:err.message
        })
       }
    }

}

export const getAllEmployeesController=async(req:Request , res:Response)=>{
    try{
        const employees =   await getAllEmployees()
         return res.status(200).json({
           success:true,
           message:"List of all employees",
           data:employees
         })

    }
    catch(err)
    {
   if (err instanceof Error)
       {
        res.status(500).json({
            success:false,
            message:err.message
        })
       }
    }
}

export const getEmployeeByIdController=async (req:Request,res:Response)=>{
  try{
     const {id} = req.params
       const employee = await getEmployeeById(id as string)

    if (!employee) {
    return res.status(404).json({
        success: false,
        message: "Employee not found"
    });
}
       return res.status(200).json({
           success:true,
           message:"Employee here..",
           data:employee
         })

  }

   catch(err)
    {
   if (err instanceof Error)
       {
        res.status(500).json({
            success:false,
            message:err.message
        })
       }
    
}
}

export const updateEmployeeController=async(req:Request,res:Response)=>{
      try{
     const {id} = req.params
     const data = req.body
       const employee = await updateEmployee(id as string,data)

    if (!employee) {
    return res.status(404).json({
        success: false,
        message: "Employee not found"
    });
}
       return res.status(200).json({
           success:true,
           message:"Employee updated..",
           data:employee
         })

  }

       catch(err)
    {
   if (err instanceof Error)
       {
        res.status(500).json({
            success:false,
            message:err.message
        })
       }
    
}
}

export const deleteEmployeeController=async(req:Request,res:Response)=>{
    try{
       const {id} = req.params 
         const employee = await deleteEmployee(id as string)
    
         if (!employee) {
    return res.status(404).json({
        success: false,
        message: "Employee not found"
    });
}

       return res.status(200).json({
           success:true,
           message:"Employee Deleted..",
           data:employee
         })
    }
    catch(err)
    {

     if (err instanceof Error)
       {
        res.status(500).json({
            success:false,
            message:err.message
        })
       }
}
} 