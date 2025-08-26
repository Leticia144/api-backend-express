export function listCustomers(req, res) {
    console.log('Foi feito um GET no /customer')
    res.json({
        message: 'Clientes listados com sucesso'
    })
}
