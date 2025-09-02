import { list } from '../../models/profileModel.js'

export const listProfiles= async (req, res) => {

    const result = await list()
   
    res.json({
        message: 'Usuárioss listados com sucesso',
        profiles: result
    })
}
