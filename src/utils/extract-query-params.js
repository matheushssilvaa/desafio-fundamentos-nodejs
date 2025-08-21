export function extractQueryParams(query = '') {
  if (!query.startsWith('?')) return {}

  return query
    .substring(1) // mais moderno que .substr
    .split('&')
    .reduce((queryParams, param) => {
      const [key, value] = param.split('=')
      if (key) queryParams[key] = value
      return queryParams
    }, {})
}
