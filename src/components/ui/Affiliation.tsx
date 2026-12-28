/**
 * University, faculty and department. Each name stays in one piece, and phones
 * put the department on its own line.
 */
export default function Affiliation({ name }: { name: string }) {
  const [university, faculty, department] = name.split(" ");
  return (
    <>
      <span className="inline-block">{university}</span>{" "}
      <span className="inline-block">{faculty}</span>{" "}
      <span className="inline-block max-sm:block">{department}</span>
    </>
  );
}
