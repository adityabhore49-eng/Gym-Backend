const enrollmentmodel = require("./enrollment.model")

const list = async (req, res) => {
   try {

      const listdata = await enrollmentmodel.find()
      return res.json(listdata)``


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

      const showdata =  await enrollmentmodel.findById({_id: id})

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

         class_id,
         member_id,
         enrollment_date,
         status,
         waitlist_position,
         attendance_count,
         created_at,
         updated_at




      } = req.body

      const save = await enrollmentmodel.create({

         class_id,
         member_id,
         enrollment_date,
         status,
         waitlist_position,
         attendance_count,
         created_at,
         updated_at

      })

      if(!save){
         return res.json({
            message:"Somthing went wrong!"
         })
      }

      return res.json({

         class_id,
         member_id,
         enrollment_date,
         status,
         waitlist_position,
         attendance_count,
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

const updated = (req, res) => {

   try {

      const {

         class_id,
         member_id,
         enrollment_date,
         status,
         waitlist_position,
         attendance_count,
         created_at,
         updated_at




      } = req.body

      return res.json({

         class_id,
         member_id,
         enrollment_date,
         status,
         waitlist_position,
         attendance_count,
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

const deleted = async (req, res) => {

   try {

      const { id } = req.params
      
      const  deletdata = await enrollmentmodel.deleteOne({_id:id})

      return res.json(id)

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