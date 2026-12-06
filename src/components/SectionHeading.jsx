export default function SectionHeading({ title, sub }) {
  return (
    <>
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
    </>
  );
}
