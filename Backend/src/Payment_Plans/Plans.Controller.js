const plansmodel = require("./Plans.model")

const list = async (req, res) => {
    try {

        const listdata = await plansmodel.find()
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

        const showdata = await plansmodel.findById({ _id: id })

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

            member_id,
            membership_plan_id,
            total_amount,
            installment_count,
            installment_amount,
            frequency,
            start_date,
            end_date,
            status,
            created_at,
            updated_at


        } = req.body

        const save = await plansmodel.create({

            member_id,
            membership_plan_id,
            total_amount,
            installment_count,
            installment_amount,
            frequency,
            start_date,
            end_date,
            status,
            created_at,
            updated_at

        })

        if (!save) {
            return res.json({
                message: "Somthing went wrong!"
            })

        }

        return res.json({

            member_id,
            membership_plan_id,
            total_amount,
            installment_count,
            installment_amount,
            frequency,
            start_date,
            end_date,
            status,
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
            member_id,
            membership_plan_id,
            total_amount,
            installment_count,
            installment_amount,
            frequency,
            start_date,
            end_date,
            status,
            created_at,
            updated_at


        } = req.body

        return res.json({

            member_id,
            membership_plan_id,
            total_amount,
            installment_count,
            installment_amount,
            frequency,
            start_date,
            end_date,
            status,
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

const deleted = async (req, res) => {

    try {

        const { id } = req.params

       const deletedata = await plansmodel.deleteOne({_id:id})
       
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