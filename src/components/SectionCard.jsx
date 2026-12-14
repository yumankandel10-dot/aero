import './SectionCard.css';

function SectionCard({
  code,
  title,
  icon: Icon,
  headerRight,
  interactive = false,
  ticks = false,
  className = '',
  children,
}) {
  return (
    <section
      className={`panel-card ${interactive ? 'panel-card--interactive' : ''} ${
        ticks ? 'corner-ticks' : ''
      } ${className}`}
    >
      {(code || title || headerRight) && (
        <div className="panel-card__header">
          <div className="panel-card__title-wrap">
            {Icon && (
              <span className="panel-card__icon" aria-hidden="true">
                <Icon size={15} strokeWidth={1.8} />
              </span>
            )}
            {code && <span className="panel-card__code">{code}</span>}
            {title && <h2 className="panel-card__title font-display">{title}</h2>}
          </div>
          {headerRight && <div className="panel-card__right">{headerRight}</div>}
        </div>
      )}
      <div className="panel-card__body">{children}</div>
    </section>
  );
}

export default SectionCard;
