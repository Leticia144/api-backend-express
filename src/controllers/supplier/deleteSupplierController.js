export function deleteSupplier(req, res) {
    const id = req.params.id
    res.json({message: `fornecedor com ID ${id} deletado com sucesso`})
}
