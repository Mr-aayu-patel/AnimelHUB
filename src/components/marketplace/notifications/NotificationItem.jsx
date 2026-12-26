export default function NotificationItem({ item, onOpen }) {
  return (
    <button
      type="button"
      className="ah-list-row"
      onClick={() => onOpen(item)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <strong style={{ color: item.read ? '#404a45' : '#171f1a' }}>
          {!item.read && (
            <span
              style={{
                display: 'inline-block',
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#1f7333',
                marginRight: 7,
              }}
            />
          )}
          {item.title}
        </strong>
        <span style={{ fontSize: 12, color: '#616b63' }}>{item.detail}</span>
      </div>
      <span style={{ fontSize: 11, color: '#616b63', whiteSpace: 'nowrap' }}>
        {item.time}
      </span>
    </button>
  );
}
