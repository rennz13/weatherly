function GlassPanel({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`glass-card ${className}`}>{children}</Tag>
}

export default GlassPanel
