import { Router } from "express";
import { createEmployeeController, deleteEmployeeController, getAllEmployeesController, getEmployeeByIdController, updateEmployeeController } from "./employee.controller";

 const EmployeeRouter= Router()


EmployeeRouter.post("/",createEmployeeController)
EmployeeRouter.get("/",getAllEmployeesController)
EmployeeRouter.get("/:id",getEmployeeByIdController)
EmployeeRouter.put("/:id",updateEmployeeController)
EmployeeRouter.delete("/:id",deleteEmployeeController)

export default EmployeeRouter