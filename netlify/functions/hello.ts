// netlify/functions/hello.ts
export async function handler() {
  return {
    statusCode: 200,
    body: JSON.stringify({ value: "Hello from Netlify Functions!" }),
  };
}
