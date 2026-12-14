import StatusBadge from './StatusBadge';
import './PageHeader.css';

function PageHeader({
  code,
  title,
  subtitle,
  badge,
  badgeVariant = 'ready',
  compact = false,
  actions,
}) {
  return (
    <header className={`page-header ${compact ? 'page-header--compact' : ''} corner-ticks`}>
      <div className="page-header__main">
        <div className="page-header__top">
          {code && <span className="tech-label">{code}</span>}
          {badge && <StatusBadge label={badge} variant={badgeVariant} />}
        </div>
        <h1 className="page-header__title font-display">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}

export default PageHeader;
