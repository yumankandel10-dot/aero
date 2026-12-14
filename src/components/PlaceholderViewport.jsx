import StatusBadge from './StatusBadge';
import './PlaceholderViewport.css';

function PlaceholderViewport({
  viewportId,
  statusLabel = 'UNDER DEVELOPMENT · PHASE 02',
  icon: Icon,
  title,
  description,
  plannedTags = [],
  footerLeft,
  footerRight,
  children,
}) {
  return (
    <div className="viewport-stage blueprint-grid corner-ticks">
      <div className="viewport-stage__topbar">
        <span className="viewport-stage__id">{viewportId}</span>
        <StatusBadge label={statusLabel} variant="dev" />
      </div>

      <div className="viewport-stage__canvas">
        <div className="viewport-stage__crosshair-h" aria-hidden="true" />
        <div className="viewport-stage__crosshair-v" aria-hidden="true" />

        <div className="viewport-stage__center">
          {Icon && (
            <div className="viewport-stage__reticle" aria-hidden="true">
              <Icon size={26} strokeWidth={1.5} />
            </div>
          )}

          <span className="viewport-stage__notice">MODULE STATUS // IN DEVELOPMENT</span>
          <h2 className="viewport-stage__title font-display">{title}</h2>
          <p className="viewport-stage__desc">{description}</p>

          {plannedTags.length > 0 && (
            <div className="viewport-stage__tags">
              {plannedTags.map((tag) => (
                <span key={tag} className="viewport-stage__tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {children}
        </div>
      </div>

      {(footerLeft || footerRight) && (
        <div className="viewport-stage__footer">
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      )}
    </div>
  );
}

export default PlaceholderViewport;
