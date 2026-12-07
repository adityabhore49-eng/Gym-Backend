const Membershipmodel = require("./Membership.model")

const list = async (req, res) => {
    try {

      const listdata = await Membershipmodel.find()
       return res.json(listdata)
   } catch (error) {

      console.log(error);

      return res.json({
         message:error
      })
      
      
   }
}

const show = async (req, res) => {

    try {

        const { id } = req.params

        const showdata = await Membershipmodel.findById({_id:id})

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

            plan_name,
            plan_code,
            description,
            duration_months,
            duration_days,
            price,
            discount_price,
            joining_fee,
            features,
            is_active,
            is_popular,
            trial_days,
            max_classes_per_month,
            includes_personal_trainers,
            locker_access,
            parking_access,
            guest_passes,
            created_at,
            updated_at


        } = req.body


        const save = await Membershipmodel.create({
            plan_name,
            plan_code,
            description,
            duration_months: duration_months ? Number(duration_months) : 1,
            duration_days: duration_days ? Number(duration_days) : 30,
            price: price ? Number(price) : 0,
            discount_price: discount_price ? Number(discount_price) : 0,
            joining_fee: joining_fee ? Number(joining_fee) : 0,
            features,
            is_active: is_active !== undefined ? is_active : true,
            is_popular: is_popular !== undefined ? is_popular : false,
            trial_days: trial_days ? Number(trial_days) : 0,
            max_classes_per_month: max_classes_per_month ? Number(max_classes_per_month) : 0,
            includes_personal_trainers: includes_personal_trainers !== undefined ? includes_personal_trainers : false,
            locker_access: locker_access !== undefined ? locker_access : false,
            parking_access: parking_access !== undefined ? parking_access : false,
            guest_passes: guest_passes ? Number(guest_passes) : 0,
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
            message: "Error creating membership plan",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            plan_name,
            plan_code,
            description,
            duration_months,
            duration_days,
            price,
            discount_price,
            joining_fee,
            features,
            is_active,
            is_popular,
            trial_days,
            max_classes_per_month,
            includes_personal_trainers,
            locker_access,
            parking_access,
            guest_passes
        } = req.body

        const updateplan = await Membershipmodel.findByIdAndUpdate(id, {
            plan_name,
            plan_code,
            description,
            duration_months: duration_months ? Number(duration_months) : 1,
            duration_days: duration_days ? Number(duration_days) : 30,
            price: price ? Number(price) : 0,
            discount_price: discount_price ? Number(discount_price) : 0,
            joining_fee: joining_fee ? Number(joining_fee) : 0,
            features,
            is_active: is_active !== undefined ? is_active : true,
            is_popular: is_popular !== undefined ? is_popular : false,
            trial_days: trial_days ? Number(trial_days) : 0,
            max_classes_per_month: max_classes_per_month ? Number(max_classes_per_month) : 0,
            includes_personal_trainers: includes_personal_trainers !== undefined ? includes_personal_trainers : false,
            locker_access: locker_access !== undefined ? locker_access : false,
            parking_access: parking_access !== undefined ? parking_access : false,
            guest_passes: guest_passes ? Number(guest_passes) : 0,
            updated_at: new Date().toISOString()
        }, { new: true })

        if (!updateplan) {
            return res.status(404).json({ message: "Membership plan not found" })
        }

        return res.status(200).json(updateplan)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating membership plan",
            error: error.message
        })
    }
}

const deleted = async (req, res) => {

    try {

        const { id } = req.params

         const deletedata = await Membershipmodel.deleteOne({_id:id})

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