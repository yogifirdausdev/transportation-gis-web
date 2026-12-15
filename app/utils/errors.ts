// The server's own message when it sent one; otherwise the fallback plus the HTTP status,
// so errors from a gateway or proxy (which send no app message) are still identifiable.
export function errorMessage(e: any, fallback: string) {
  const message = e?.data?.statusMessage
  if (typeof message === 'string' && message) return message
  const status = e?.statusCode ?? e?.status ?? e?.response?.status
  return status ? `${fallback} (${status})` : `${fallback} (tidak ada koneksi)`
}
