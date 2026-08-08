
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  findEmployee
} from "../employee/employee.service";

export const employeeFunctions = {
  getAllEmployees: async () => {
    return await getAllEmployees();
  },

  getEmployeeById: async (args: { id: string }) => {
    return await getEmployeeById(args.id);
  },

  createEmployee: async (args: {
    name: string;
    email: string;
    phone: number;
    department: string;
    designation: string;
    Salary: number;
  }) => {
    return await createEmployee(args);
  },

  updateEmployee: async (args: {
    id: string;
    data: {
      name?: string;
      email?: string;
      phone?: number;
      department?: string;
      designation?: string;
      Salary?: number;
    };
  }) => {
    return await updateEmployee(args.id, args.data);
  },

  deleteEmployee: async (args: { id: string }) => {
    return await deleteEmployee(args.id);
  },
  findEmployee: async (args: { query: string }) => {
  return await findEmployee(args.query);
},
};

