export default function Project({ project }) {
  const { id, name, kind, image, alt, text, role, stack, href, linkLabel, status } = project;
  const picture = <img src={image} alt={alt} width="1440" height="1080" loading="lazy" />;

  return (
    <article id={id} className="project">
      {href ? (
        <a className="shot" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          {picture}
        </a>
      ) : (
        <div className="shot">{picture}</div>
      )}
      <div className="project-info">
        <header>
          <h3>{name}</h3>
          <p className="muted">{kind}</p>
        </header>
        <div className="project-text">
          <p>{text}</p>
          {href ? (
            <a className="link" href={href} target="_blank" rel="noopener noreferrer">
              {linkLabel}
            </a>
          ) : (
            <p className="muted">{status}</p>
          )}
        </div>
        <dl>
          <div>
            <dt>Role</dt>
            <dd>{role}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{stack}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
