/** Transición entre páginas: el template se vuelve a montar en cada ruta. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
