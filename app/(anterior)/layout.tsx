import LiquidBackground from "@/components/LiquidBackground";

// Páginas del sitio anterior (santuario, tiendapp, projects) mientras se rehacen con la marca 2027.
export default function AnteriorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LiquidBackground />
      <div className="prism-mesh"></div>
      {children}
    </>
  );
}
