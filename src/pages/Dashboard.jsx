import React from 'react';
import MetricCard from '../components/dashboard/MetricCard';
import ChartWidget from '../components/dashboard/ChartWidget';

const Dashboard = () => {
  const metrics = [
    { title: 'Total Users', value: 1234 },
    { title: 'Revenue', value: '$56,789' },
    { title: 'Orders', value: 567 },
  ];

  const chartData = { labels: ['Jan', 'Feb', 'Mar'], values: [10, 20, 30] };

  return (
    <div>
      <h1>Dashboard</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {metrics.map((metric, index) => (
          <MetricCard key={index} title={metric.title} value={metric.value} />
        ))}
      </div>
      <ChartWidget title="Monthly Sales" data={chartData} />
    </div>
  );
};

export default Dashboard;