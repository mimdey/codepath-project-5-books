import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

function ShowCharts({ shows }) {
  const ratingData = shows
    .filter((show) => show.rating.average)
    .slice(0, 10)
    .map((show) => ({
      name: show.name,
      rating: show.rating.average
    }))

  const runningCount = shows.filter((show) => show.status === 'Running').length
  const endedCount = shows.filter((show) => show.status === 'Ended').length
  const otherCount = shows.filter(
    (show) => show.status !== 'Running' && show.status !== 'Ended'
  ).length

  const statusData = [
    { name: 'Running', value: runningCount },
    { name: 'Ended', value: endedCount },
    { name: 'Other', value: otherCount }
  ]

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658']

  return (
    <div className="charts-section">
      <div className="chart-card">
        <h3>Top Show Ratings</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ratingData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" hide />
            <YAxis />
            <Tooltip />
            <Bar dataKey="rating" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3>Show Status Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {statusData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ShowCharts