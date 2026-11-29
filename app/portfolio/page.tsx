import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfólio | NORTH GROUP",
  description:
    "Conheça os projetos, soluções digitais e resultados desenvolvidos pela NORTH GROUP.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#080808",
      }}
    >
      <iframe
        src="/portfolio/index.html"
        title="Portfólio NORTH GROUP"
        style={{
          display: "block",
          width: "100%",
          minHeight: "100vh",
          height: "100vh",
          border: "none",
          background: "#080808",
        }}
      />
    </main>
  );
}
