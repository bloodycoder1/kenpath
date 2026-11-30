//Error when the server is not working bro.
export function getErrorMessage(error: unknown): string {
  const data = (error as { data?: { error?: string } } | undefined)?.data
  return data?.error || 'Cannot reach the server. Please try again.'
}
