// toast-data.ts
export const toastCatalog = [
  { type: 'success', action: 'save',   message: 'Cambios guardados.', description: 'Tus cambios se han aplicado correctamente.' },
  { type: 'success', action: 'create', message: 'Elemento creado.',   description: 'El nuevo elemento está disponible en la lista.' },
  { type: 'success', action: 'update', message: 'Elemento actualizado.', description: 'Los cambios en el elemento se aplicaron correctamente.' },
  { type: 'success', action: 'delete', message: 'Elemento eliminado.',   description: 'El elemento ya no está disponible en la lista.' },
  { type: 'success', action: 'submit', message: 'Formulario enviado.',   description: 'Tu información ha sido enviada correctamente.' },

  { type: 'error',   action: 'generic',      message: 'Error inesperado.', description: 'Ha ocurrido un error. Inténtalo nuevamente.' },
  { type: 'error',   action: 'network',      message: 'Error de red.', description: 'Verifica tu conexión a internet e inténtalo de nuevo.' },
  { type: 'error',   action: 'unauthorized', message: 'Acceso denegado.', description: 'No tienes permisos para realizar esta acción.' },
  { type: 'error',   action: 'notFound',     message: 'Recurso no encontrado.', description: 'El recurso solicitado no está disponible.' },
  { type: 'error',   action: 'validation',   message: 'Error de validación.', description: 'Revisa los campos requeridos en el formulario.' },

  { type: 'warning', action: 'unsaved',    message: 'Cambios sin guardar.', description: 'Recuerda guardar antes de salir.' },
  { type: 'warning', action: 'limit',      message: 'Límite alcanzado.', description: 'Has llegado al límite permitido.' },
  { type: 'warning', action: 'deprecated', message: 'Función obsoleta.', description: 'Esta función dejará de estar disponible próximamente.' },

  { type: 'info',    action: 'loading',    message: 'Cargando...', description: 'Estamos obteniendo la información, por favor espera.' },
  { type: 'info',    action: 'processing', message: 'Procesando...', description: 'Estamos procesando tu solicitud.' },
  { type: 'info',    action: 'empty',      message: 'Sin datos.', description: 'No hay registros disponibles para mostrar.' },
  { type: 'info',    action: 'copied',     message: 'Copiado.', description: 'El contenido ha sido copiado al portapapeles.' },
] as const;

type ToastEntry = typeof toastCatalog[number];                       // todas las entradas
type ToastType  = ToastEntry['type'];                                // 'success' | 'error' | 'warning' | 'info'
type ToastAction<T extends ToastType> = Extract<ToastEntry, { type: T }>['action'];

import { toast } from 'sonner';

export function showToast<T extends ToastType, A extends ToastAction<T>>(
  type: T,
  action: A
): void {
  const entry = toastCatalog.find(e => e.type === type && e.action === action)!;
  toast[type](entry.message, { description: entry.description });
}