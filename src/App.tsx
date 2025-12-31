export function templateFunction(_data: unknown): string {
  return "template-result";
}

export default function App() {
  return (
    <main style={{ padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <h1>React + Vite Template</h1>
      <p>templateFunction(): {templateFunction({})}</p>
    </main>
  );
}

