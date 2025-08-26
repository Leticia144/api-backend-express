export function createSupplier(req, res) {
    const dados = req.body
    res.json({
        message: 'Fornecedor criado com sucesso',
        car: dados
    })
}
