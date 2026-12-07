const profilemodel = require("./Profile.model")

const list = async (req, res) => {
    try {

        const listdata = await profilemodel.find()
        return res.json(listdata)
    } catch (error) {

        console.log(error);

        return res.json({
            message: error
        })


    }
}

const show = async (req, res) => {

    try {

        const { id } = req.params

        const showdata = await profilemodel.findById({ _id: id })

        return res.json(showdata)

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Error"
        })


    }
}

const store = async (req, res) => {
    try {


        const {

            gym_name,
            owner_name,
            email,
            phone,
            alternate_phone,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            latitude,
            longitude,
            logo_url,
            banner_url,
            gst_number,
            pan_number,
            bank_name,
            account_number,
            ifsc_code,
            opening_time,
            closing_time,
            working_days,
            holidays,
            about_us,
            created_at,
            updated_at


        } = req.body


        const save = await profilemodel.create({

            gym_name,
            owner_name,
            email,
            phone,
            alternate_phone,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            latitude,
            longitude,
            logo_url,
            banner_url,
            gst_number,
            pan_number,
            bank_name,
            account_number,
            ifsc_code,
            opening_time,
            closing_time,
            working_days,
            holidays,
            about_us,
            created_at,
            updated_at

        })

        if (!save) {
            return res.json({
                message: "Somthing went wrong!"
            })

        }




        return res.json({

            gym_name,
            owner_name,
            email,
            phone,
            alternate_phone,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            latitude,
            longitude,
            logo_url,
            banner_url,
            gst_number,
            pan_number,
            bank_name,
            account_number,
            ifsc_code,
            opening_time,
            closing_time,
            working_days,
            holidays,
            about_us,
            created_at,
            updated_at

        })


    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: error
        })


    }
}

const updated = (req, res) => {
    try {


        const {
            gym_name,
            owner_name,
            email,
            phone,
            alternate_phone,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            latitude,
            longitude,
            logo_url,
            banner_url,
            gst_number,
            pan_number,
            bank_name,
            account_number,
            ifsc_code,
            opening_time,
            closing_time,
            working_days,
            holidays,
            about_us,
            created_at,
            updated_at


        } = req.body

        return res.json({

            gym_name,
            owner_name,
            email,
            phone,
            alternate_phone,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            latitude,
            longitude,
            logo_url,
            banner_url,
            gst_number,
            pan_number,
            bank_name,
            account_number,
            ifsc_code,
            opening_time,
            closing_time,
            working_days,
            holidays,
            about_us,
            created_at,
            updated_at
        })


    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Error"
        })


    }
}

const deleted = async(req, res) => {

    try {

        const { id } = req.params
        const deletedata = await profilemodel.deleteOne({_id:id})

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