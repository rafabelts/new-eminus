import { useEffect, useState } from "react";

type LeftTimeHook = {
  showTimeLeft: string;
  statusStyle: string;
};

export function useTimeLeft(timeLeft: string): LeftTimeHook {
  const [showTimeLeft, setShowTimeLeft] = useState<string>("");
  const [statusStyle, setStatusStyle] = useState<string>("still");

  useEffect(() => {
    function updateTime() {
      const diffMs = new Date(timeLeft).getTime() - Date.now();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMs > 0) {
        const diffHours = Math.floor(
          (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const diffMinutes = Math.floor(
          (diffMs % (1000 * 60 * 60)) / (1000 * 60),
        );

        switch (true) {
          case diffDays >= 2:
            setShowTimeLeft(`${diffDays} días restantes`);
            break;
          case diffHours >= 1:
            setShowTimeLeft(`${diffHours} horas restantes`);
            setStatusStyle("warning");
            break;
          case diffMinutes >= 1:
            setShowTimeLeft(`${diffMinutes} minutos restantes`);
            setStatusStyle("warning");
            break;
          default:
            setShowTimeLeft("No se tiene un tiempo restante");
            setStatusStyle("#B2B2AB");
            break;
        }

        return;
      }

      setShowTimeLeft("Actividad vencida");
      setStatusStyle("urgent");
    }
    updateTime();

    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  return { showTimeLeft, statusStyle };
}
