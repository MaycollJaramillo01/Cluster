// El emisor sigue atendiendo el LMS después de trasladar las campañas al CRM de destino.
export function commercialOperationsEnabled() {
  const mode = process.env.CRM_OPERATIONS_ENABLED;
  return mode !== 'false' && mode !== 'lms-only';
}
