export const logger = (req, res, next) => {
    console.log(`${req.method} - ${req.originalUrl} - ${new Date().toISOString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`)
    next()
}