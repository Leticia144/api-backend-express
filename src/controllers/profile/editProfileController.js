export function editProfile(req, res) {
    const id = req.params.id
    const dados = req.body
    console.log(dados)
    res.json({
        message: 'dados atualizados com sucesso',
        modelo: dados.modelo
    })
}
