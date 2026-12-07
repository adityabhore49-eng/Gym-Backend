
const Attendancemodel = require("./Attendance.model")

const list = async (req,res)=>{
   try {
     

      const listdata = await Attendancemodel.find()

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

      const showdata = await Attendancemodel.findById({_id:id})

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

          member_id,
          check_in_time,
          check_out_time,
          date,
          attendance_type,
          method,
          check_in_device,
          check_out_device,
          class_id,
          duration_minutes,
          status,
          notes,
          created_at,
          updated_at


      }=req.body


        const save = await Attendancemodel.create({
            member_id,
            check_in_time,
            check_out_time,
            date: date || new Date().toISOString().slice(0, 10),
            attendance_type: attendance_type || "Gym",
            method: method || "Manual",
            check_in_device,
            check_out_device,
            class_id,
            duration_minutes: duration_minutes ? Number(duration_minutes) : 60,
            status: status || "Present",
            notes,
            created_at: created_at || new Date().toISOString(),
            updated_at: updated_at || new Date().toISOString()
        })

        if (!save) {
            return res.status(400).json({
                message: "Something went wrong"
            })
        }

        return res.status(201).json(save)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error recording attendance",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            member_id,
            check_in_time,
            check_out_time,
            date,
            attendance_type,
            method,
            check_in_device,
            check_out_device,
            class_id,
            duration_minutes,
            status,
            notes
        } = req.body

        const updateattendance = await Attendancemodel.findByIdAndUpdate(id, {
            member_id,
            check_in_time,
            check_out_time,
            date,
            attendance_type,
            method,
            check_in_device,
            check_out_device,
            class_id,
            duration_minutes: duration_minutes ? Number(duration_minutes) : 60,
            status,
            notes,
            updated_at: new Date().toISOString()
        }, { new: true })

        if (!updateattendance) {
            return res.status(404).json({ message: "Attendance record not found" })
        }

        return res.status(200).json(updateattendance)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating attendance",
            error: error.message
        })
    }
}



const deleted = async (req,res)=>{
   
   try {

      const {id}=req.params

      const deletedata = await Attendancemodel.deleteOne({_id:id})

      return res.json(deletedata)
      
     } catch (error) {

      console.log(error);

      return res.status(500).json({
         message:"Error"
      })
      
      
     }



}

module.exports={
    list,show,store,updated,deleted
}