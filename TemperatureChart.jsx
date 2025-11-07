import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const TemperatureChart = ({ data }) => {
  const chartData = data.list.map((d) => ({
    time: d.dt_txt.split(" ")[1],
    temp: d.main.temp,
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={chartData}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="temp" stroke="#007bff" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TemperatureChart;
