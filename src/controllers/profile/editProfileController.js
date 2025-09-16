import { update } from "../../models/profileModel.js";


export const editProfileController = async (req, res) => {
    const id = req.params.id
    const profile = req.body
   
    const result = await update(+id, dados)


    res.json({
        message: 'Usuário editado com sucesso',
        profile: dados
    })
}
