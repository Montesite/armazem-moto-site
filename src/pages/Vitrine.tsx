import { useEffect, useState } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState("100vh");

  useEffect(() => {
    const calculateHeight = () => {
      // 80px (header) + 63px (badge) = 143px
      const height = window.innerHeight - 143;
      setIframeHeight(`${height}px`);
    };

    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    return () => window.removeEventListener("resize", calculateHeight);
  }, []);

  useEffect(() => {
    // Carrega o script do MonteSite
    const script = document.createElement("script");
    script.src = "https://vaabpicspdbolvutnscp.supabase.co/functions/v1/get-footer-iframe";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Remove o script quando o componente for desmontado
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden flex flex-col fixed inset-0">
      <Header />
      <div className="flex-1 mt-20 overflow-hidden">
        <iframe
          src="https://v4.egestor.com.br/vitrine/?s=armazemshopmotos"
          style={{
            width: "100%",
            height: iframeHeight,
            border: "none",
          }}
          title="Demonstração de Vitrine"
        />
      </div>
      <div id="montesite-footer-badge" className="h-[63px]"></div>
    </div>
  );
};

export default Vitrine;
