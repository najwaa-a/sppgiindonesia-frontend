export function getApiErrorMessage(error, fallback) {
  const message = error.response?.data?.message;
  if (Array.isArray(message)) {
    return message.join(', ');
  }
  if (typeof message === 'string') {
    return message;
  }
  return error.message || fallback;
}
