import Clock from "./Clock";

export default function App() {
  return (
    <div>
      <h1>World Clock</h1>

      <Clock timeZone="Asia/Singapore" label="Singapore" />
      <Clock timeZone="Europe/London" label="London" />
      <Clock timeZone="America/New_York" label="New York" />
    </div>
  );
}