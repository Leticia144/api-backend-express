export function createCustomer(req, res) {
    const dados = req.body
    res.json({
        message: 'Cliente criado com sucesso',
        customer: dados
    })
}
