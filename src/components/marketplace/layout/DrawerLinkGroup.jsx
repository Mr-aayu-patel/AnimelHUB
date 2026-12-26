export default function DrawerLinkGroup({ title, links, activeScreen, onSelect }) {
  return (
    <div>
      <p className="ah-drawer__section-label">{title}</p>
      {links.map((item) => {
        const IconComponent = item.Icon;
        const active = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`ah-drawer__link ${active ? 'ah-drawer__link--active' : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <IconComponent size={17} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
