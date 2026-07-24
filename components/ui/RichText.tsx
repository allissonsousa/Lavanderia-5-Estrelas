/**
 * Renders inline **bold** markup as <strong>. Content is authored in lib/posts.ts,
 * never from user input, so a small manual parser (no HTML injection) is enough.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
