export function createProfile(req, res) {
    const dados = req.body
    res.json({
        message: 'Usuário criado com sucesso',
        product: dados
    })
}
