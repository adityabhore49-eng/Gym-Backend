const Classemodel = require("./Classes.model")

const list = async (req,res)=>{
   try {

      const listdata = await Classemodel.find()
       return res.json(listdata)
   } catch (error) {

      console.log(error);

      return res.json({
         message:error
      })
      
      
   }
}

const show = async (req,res)=>{
    
     try {

      const {id}=req.params

      const showdata = await Classemodel.findById({_id:id})

      return res.json(showdata)
      
     } catch (error) {

      console.log(error);

      return res.status(500).json({
         message:"Error"
      })
      
      
     }



}

const store = async (req,res)=>{
   

      try {

      const {

             trainer_id,
             class_name,
             class_code,
             description,
             class_type,
             difficulty_level,
             location,
             day_of_week,
             start_time,
             end_time,
             duration_minutes,
             max_capacity,
             is_recurring,
             is_active,
             equipment_needed,
             age_restriction,
             additional_notes,
             created_at,
             updated_at
            



      }=req.body


        const save = await Classemodel.create({
            trainer_id,
            class_name,
            class_code,
            description,
            class_type,
            difficulty_level,
            location,
            day_of_week,
            start_time,
            end_time,
            duration_minutes: duration_minutes ? Number(duration_minutes) : 60,
            max_capacity: max_capacity ? Number(max_capacity) : 20,
            is_recurring: is_recurring !== undefined ? is_recurring : true,
            is_active: is_active !== undefined ? is_active : true,
            equipment_needed,
            age_restriction,
            additional_notes,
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
            message: "Error creating class",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            trainer_id,
            class_name,
            class_code,
            description,
            class_type,
            difficulty_level,
            location,
            day_of_week,
            start_time,
            end_time,
            duration_minutes,
            max_capacity,
            is_recurring,
            is_active,
            equipment_needed,
            age_restriction,
            additional_notes
        } = req.body

        const updateclass = await Classemodel.findByIdAndUpdate(id, {
            trainer_id,
            class_name,
            class_code,
            description,
            class_type,
            difficulty_level,
            location,
            day_of_week,
            start_time,
            end_time,
            duration_minutes: duration_minutes ? Number(duration_minutes) : 60,
            max_capacity: max_capacity ? Number(max_capacity) : 20,
            is_recurring: is_recurring !== undefined ? is_recurring : true,
            is_active: is_active !== undefined ? is_active : true,
            equipment_needed,
            age_restriction,
            additional_notes,
            updated_at: new Date().toISOString()
        }, { new: true })

        if (!updateclass) {
            return res.status(404).json({ message: "Class not found" })
        }

        return res.status(200).json(updateclass)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating class",
            error: error.message
        })
    }
}

const deleted= async (req,res)=>{
   
           try {

      const {id}=req.params

      const deletedata = await Classemodel.deleteOne({_id:id})

      return res.json(deletedata)
      
     } catch (error) {

      console.log(error);

      return res.status(500).json({
         message:"Error"
      })
      
      
     }



}

module.exports = {
    list,show,store,updated,deleted
}