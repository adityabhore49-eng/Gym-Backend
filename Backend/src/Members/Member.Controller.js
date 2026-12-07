const membermodel = require("./Member.model")

const list = async (req, res) => {
    try {

      const listdata = await membermodel.find()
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

      const {id}=req.params



      const showdata = await membermodel.findById({_id:id})

      return res.json(showdata)
      
     } catch (error) {

      console.log(error);

      return res.status(500).json({
         message:"Error"
      })
      
      
     }
}

const store = async (req, res) => {
    try {


        const {

            membership_id,
            first_name,
            last_name,
            email,
            phone,
            alternate_phone,
            date_of_birth,
            gender,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            emergency_contact_name,
            emergency_contact_phone,
            medical_conditions,
            medications,
            dietary_restrictions,
            fitness_goals,
            height,
            weight,
            blood_group,
            join_date,
            membership_plan_id,
            membership_start_date,
            membership_end_date,
            membership_status,
            is_active,
            emergency_contact_relation,
            created_at,
            updated_at



        } = req.body

        const profileImageName = req.file ? req.file.filename : (req.body.profile_image || "");

        const save = await membermodel.create({
            membership_id,
            first_name,
            last_name,
            email,
            phone,
            alternate_phone,
            date_of_birth,
            gender,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            emergency_contact_name,
            emergency_contact_phone,
            medical_conditions,
            medications,
            dietary_restrictions,
            fitness_goals,
            height,
            weight,
            blood_group,
            join_date: join_date || new Date(),
            membership_plan_id,
            membership_start_date,
            membership_end_date,
            membership_status: membership_status || "Active",
            is_active: is_active !== undefined ? is_active : true,
            profile_image: profileImageName,
            emergency_contact_relation,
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
            message: "Error creating member",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            membership_id,
            first_name,
            last_name,
            email,
            phone,
            alternate_phone,
            date_of_birth,
            gender,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            emergency_contact_name,
            emergency_contact_phone,
            medical_conditions,
            medications,
            dietary_restrictions,
            fitness_goals,
            height,
            weight,
            blood_group,
            join_date,
            membership_plan_id,
            membership_start_date,
            membership_end_date,
            membership_status,
            is_active,
            emergency_contact_relation,
            created_at,
            updated_at
        } = req.body

        const updateData = {
            membership_id,
            first_name,
            last_name,
            email,
            phone,
            alternate_phone,
            date_of_birth,
            gender,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country,
            emergency_contact_name,
            emergency_contact_phone,
            medical_conditions,
            medications,
            dietary_restrictions,
            fitness_goals,
            height,
            weight,
            blood_group,
            join_date,
            membership_plan_id,
            membership_start_date,
            membership_end_date,
            membership_status,
            is_active,
            emergency_contact_relation,
            created_at,
            updated_at: new Date().toISOString()
        }

        if (req.file) {
            updateData.profile_image = req.file.filename;
        }

        const updatemember = await membermodel.findByIdAndUpdate(id, updateData, { new: true })

        if (!updatemember) {
            return res.status(404).json({ message: "Member not found" })
        }

        return res.status(200).json(updatemember)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating member",
            error: error.message
        })
    }
}

const deleted = async (req, res) => {
    
     try {

      const {id}=req.params

       const deletedata = await membermodel.deleteOne({_id:id})

      return res.json(deletedata)
      
     } catch (error) {

      console.log(error);

      return res.status(500).json({
         message:"Error"
      })
      
      
     }
}

module.exports = {
    list, show, store, updated, deleted
}