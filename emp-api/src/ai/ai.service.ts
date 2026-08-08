
import Groq from "groq-sdk";
import { employeeTools } from "./ai.tools";
import { employeeFunctions } from "./ai.functions";

const ai = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const askAi = async (message: string) => {
  try {
    const messages: any[] = [
      {
        role: "user",
        content: message,
      },
    ];

    // -----------------------------
    // FIRST AI CALL
    // -----------------------------

    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      tools: employeeTools,
    });

    const toolCalls = response.choices[0].message.tool_calls;

    // AI answered normally without using a tool
    if (!toolCalls || toolCalls.length === 0) {
      return response.choices[0].message.content;
    }

    // Store AI's tool-call message
    messages.push(response.choices[0].message);

    // -----------------------------
    // EXECUTE TOOL
    // -----------------------------

    const toolCall = toolCalls[0];

    const functionName = toolCall.function.name;

    const fn =
      employeeFunctions[
        functionName as keyof typeof employeeFunctions
      ];

    if (!fn) {
      throw new Error(`Unknown function: ${functionName}`);
    }

    // AI sends arguments as JSON string
    const args = JSON.parse(toolCall.function.arguments);

    // Execute selected backend function
    const result = await fn(args);

    // -----------------------------
    // SEND TOOL RESULT TO AI
    // -----------------------------

    messages.push({
      role: "tool",
      tool_call_id: toolCall.id,
      content: JSON.stringify(result),
    });

    // -----------------------------
    // SECOND AI CALL
    // -----------------------------

    const finalResponse = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
You are an employee management AI assistant.

Rules:
- Use the employee data returned by the tools.
- Never invent employee information.
- Keep responses clear and concise.
- When showing multiple employees, use a Markdown table.
- Display email addresses as plain text.
- Never create mailto links.
- When showing one employee, use clear bullet points.
- After creating, updating, or deleting an employee, clearly tell the user what happened.
          `,
        },
        ...messages,
      ],
    });

    return finalResponse.choices[0].message.content;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Something went wrong");
  }
};

