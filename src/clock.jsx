export default function Clock({ timeZone, label }) {
  const now = new Date();

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(now);

  return (
    <div style={{ margin: "20px" }}>
      <h2>{label}</h2>
      <p>{time}</p>
    </div>
  );
}