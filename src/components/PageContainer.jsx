export default function PageContainer({ children }) {
  return (
    <main className="page-scroll">
      <div className="page-container">{children}</div>
    </main>
  );
}
