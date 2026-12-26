export default function EmptyState({
  title,
  description,
  action = null,
  as = 'div',
}) {
  const Tag = as;
  return (
    <Tag className="ah-empty-box">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </Tag>
  );
}
