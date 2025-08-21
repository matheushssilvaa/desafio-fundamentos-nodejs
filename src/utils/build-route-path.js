// regex usada para verificar parametros de rotas

export function buildRoutPath(path) {

    const routeParametersRegex = /:([a-zA-Z]+)/g
    const pathWithParams = path.replaceAll(routeParametersRegex, '(?<$1>[a-z0-9\-_]+)')

    //return new RegExp(routeParametersRegex)

    //console.log(Array.from(path.matchAll(routeParametersRegex))) // encontra a rota que corresponde a regex encontrada em routeParametersRegex

    const pathRegex = new RegExp(`^${pathWithParams}(?<query>\\?(.*))?$`)

    return pathRegex
}