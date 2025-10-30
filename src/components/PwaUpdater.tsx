import { useRegisterSW } from "virtual:pwa-register/react";

export const PwaUpdater: React.FC = () => {
  const { needRefresh, offlineReady, updateServiceWorker } = useRegisterSW({
    onRegistered: (r) => r && setInterval(() => r.update(), 60 * 60 * 1000),
    onRegisterError: (err) => console.error("SW registration error", err),
  });


  if (!needRefresh[0] && !offlineReady[0]) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-dark text-white px-4 py-2 rounded shadow">
      {offlineReady[0] && <span>App lista para usar offline 🚀</span>}
      {needRefresh[0] && (
        <>
          <span>Nueva versión disponible</span>
          <button
            onClick={() => updateServiceWorker(true)}
            className="ml-2 underline"
          >
            Actualizar
          </button>
        </>
      )}
    </div>
  );
};
