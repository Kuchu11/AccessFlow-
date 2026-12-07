function MetricCard({ label, value, description }) {
  return (
    <article className="institutional-metric">
      <span>{label}</span>

      <strong>{value}</strong>

      <small>{description}</small>
    </article>
  )
}

export default MetricCard