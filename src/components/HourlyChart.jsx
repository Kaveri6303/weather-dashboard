
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

function HourlyChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const lat = 17.3850;
    const lon = 78.4867;

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m`
    )
      .then((res) => res.json())
      .then((res) => {
        const formatted = res.hourly.time
          .slice(0, 12) // take more data
          .map((t, i) => ({
            time: t.split("T")[1],
            temp: res.hourly.temperature_2m[i],
          }))
          .filter((_, i) => i % 2 === 0); // remove alternate values

        setData(formatted);
      });
  }, []);

  return (
    <div>
      <h2>Hourly Temperature</h2>
      <LineChart width={600} height={300} data={data}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="temp" stroke="blue" strokeWidth={2} />
      </LineChart>
    </div>
  );
}

export default HourlyChart;