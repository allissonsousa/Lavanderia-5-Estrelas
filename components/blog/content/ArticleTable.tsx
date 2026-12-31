export default function ArticleTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabela">
      <table className="article-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
