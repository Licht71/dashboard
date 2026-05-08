import React from 'react';

const ChartWidget = ({ title, data }) => {
  return (
    <div className="chart-widget">
      <h3>{title}</h3>
      {/* Placeholder for chart component */}
      <p>Chart data: {JSON.stringify(data)}</p>
    </div>
  );
};

export default ChartWidget;