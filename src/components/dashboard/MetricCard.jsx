import React from 'react';

const MetricCard = ({ title, value }) => {
  return (
    <div className="metric-card">
      <h4>{title}</h4>
      <span>{value}</span>
    </div>
  );
};

export default MetricCard;