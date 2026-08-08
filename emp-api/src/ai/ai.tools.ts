
export const employeeTools = [
  {
    type: "function",
    function: {
      name: "getAllEmployees",
      description: "Get a list of all employees",
      parameters: {
        type: "object",
        properties: {},
        required: [],
      },
    },
  },

  {
    type: "function",
    function: {
      name: "getEmployeeById",
      description: "Get one employee using their MongoDB ID",
      parameters: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "MongoDB ID of the employee",
          },
        },
        required: ["id"],
      },
    },
  },

  {
    type: "function",
    function: {
      name: "createEmployee",
      description: "Create a new employee",
      parameters: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Employee full name",
          },
          email: {
            type: "string",
            description: "Employee email address",
          },
          phone: {
            type: "number",
            description: "Employee phone number",
          },
          department: {
            type: "string",
            description: "Employee department",
          },
          designation: {
            type: "string",
            description: "Employee designation",
          },
          Salary: {
            type: "number",
            description: "Employee salary",
          },
        },
        required: [
          "name",
          "email",
          "phone",
          "department",
          "designation",
          "Salary",
        ],
      },
    },
  },

  {
    type: "function",
    function: {
      name: "updateEmployee",
      description: "Update an existing employee. Only provide fields that need to be changed.",
      parameters: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "MongoDB ID of the employee to update",
          },
          data: {
            type: "object",
            properties: {
              name: {
                type: "string",
              },
              email: {
                type: "string",
              },
              phone: {
                type: "number",
              },
              department: {
                type: "string",
              },
              designation: {
                type: "string",
              },
              Salary: {
                type: "number",
              },
            },
          },
        },
        required: ["id", "data"],
      },
    },
  },

  {
    type: "function",
    function: {
      name: "deleteEmployee",
      description: "Delete an employee using their MongoDB ID",
      parameters: {
        type: "object",
        properties: {
          id: {
            type: "string",
            description: "MongoDB ID of the employee to delete",
          },
        },
        required: ["id"],
      },
    },
  },
  {
  type: "function",
  function: {
    name: "findEmployee",
    description:
      "Search for employees by name, email, department, or designation",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Search text such as employee name, email, department, or designation",
        },
      },
      required: ["query"],
    },
  },
},
];

