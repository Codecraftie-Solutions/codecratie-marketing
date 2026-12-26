/**
 * The title block at the top of every page other than home: the title set
 * large, rising into place as the page opens, with a short spec line beside it.
 */
export function PageHead({
  title,
  lede,
  note,
  children,
}: {
  title: React.ReactNode;
  lede?: string;
  note?: string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="page-head">
      <div className="wrap">
        {note && (
          <p className="ph-note" aria-hidden="true">
            {note.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </p>
        )}
        <h1 className="ph-title">
          <span>{title}</span>
        </h1>
        {lede && <p className="lede ph-lede">{lede}</p>}
        {children}
      </div>
    </div>
  );
}
