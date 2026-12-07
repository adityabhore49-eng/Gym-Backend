const Adminmodel = require("./Admin.Model")

const list = async (req, res) => {


   try {

      const listdata = await Adminmodel.find()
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

      const showdata = await Adminmodel.findById({_id: id})

      

      return res.json(showdata)

   } catch (error) {

      console.log(error);
      return res.status(500).json({
         message: error
      })


   }
}









const store = async (req, res) => {

   try {

      const {

         username,
         email,
         password_hash,
         full_name,
         role,
         profile_image,
         phone,
         last_login,
          is_active,
            two_factor_enabled,
            last_ip,
         created_at,
         updated_at

      } = req.body

      const save = await Adminmodel.create({

         username,
         email,
         password_hash,
         full_name,
         role,
         profile_image,
         phone,
         last_login,
          is_active,
            two_factor_enabled,
            last_ip,
         created_at,
         updated_at


      })
      
      if(!save){

         return res.json({
            message:"Somthing went wrong!"
         })

      }



      return res.json(



         {
            "message": "Ram Ram Mandali",
            username,
            email,
            password_hash,
            full_name,
            role,
            profile_image,
            phone,
            last_login,
            is_active,
            two_factor_enabled,
            last_ip,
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



const updated = async(req, res) => {

   try {

      const {

         username,
         email,
         password_hash,
         full_name,
         role,
         profile_image,
         phone,
         last_login,
          is_active,
            two_factor_enabled,
            last_ip,
         created_at,
         updated_at

      } = req.body



      

      return res.json({


         username,
         email,
         password_hash,
         full_name,
         role,
         profile_image,
         phone,
         last_login,
          is_active,
            two_factor_enabled,
            last_ip,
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



const deleted = async(req, res) => {

   try {

      const { id } = req.params

       const deletedata = await Adminmodel.deleteOne({_id:id})

      return res.json(deletedata)

   } catch (error) {

      console.log(error)

      return res.status(500).json({
         message: error
      })

   }

}

module.exports = {
   list, show, store, updated, deleted
}



