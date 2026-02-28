export default function Footer() {
  return (
    <footer className="border-t border-secondary/20 bg-background mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-secondary">
        © {new Date().getFullYear()} C.A.P.S.T.T.MER. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
