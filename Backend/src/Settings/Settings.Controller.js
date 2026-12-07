const settingmodel = require("./Setting.model")

const list = async(req, res) => {
    try {

        const listdata = await settingmodel.find()
        return res.json(listdata)
    } catch (error) {

        console.log(error);

        return res.json({
            message: error
        })


    }
}

const show = async(req, res) => {

    try {

        const { id } = req.params

         const showdata = await settingmodel.findById({ _id: id })

        return res.json(showdata)

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Error"
        })


    }
}

const store = async(req, res) => {
    try {


        const {

            setting_key,
            setting_value,
            setting_group,
            data_type,
            description,
            is_editable,
            created_at,
            updated_at


        } = req.body

        const save = await settingmodel.create({
            setting_key,
            setting_value,
            setting_group: setting_group || "general",
            data_type: data_type || "string",
            description,
            is_editable: is_editable !== undefined ? is_editable : true,
            created_at: created_at || new Date().toISOString(),
            updated_at: updated_at || new Date().toISOString()
        })

        if (!save) {
            return res.status(400).json({
                message: "Something went wrong!"
            })
        }

        return res.status(201).json(save)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error saving setting",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            setting_key,
            setting_value,
            setting_group,
            data_type,
            description,
            is_editable
        } = req.body

        const updatedSetting = await settingmodel.findByIdAndUpdate(
            id,
            {
                setting_key,
                setting_value,
                setting_group: setting_group || "general",
                data_type: data_type || "string",
                description,
                is_editable: is_editable !== undefined ? is_editable : true,
                updated_at: new Date().toISOString()
            },
            { new: true }
        )

        if (!updatedSetting) {
            return res.status(404).json({ message: "Setting not found" })
        }

        return res.status(200).json(updatedSetting)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating setting",
            error: error.message
        })
    }
}

const deleted = async(req, res) => {

    try {

        const { id } = req.params

         const deletedata = await settingmodel.deleteOne({_id:id})

        return res.json(deletedata)

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Error"
        })


    }
}

module.exports = {
    list, show, store, updated, deleted
}