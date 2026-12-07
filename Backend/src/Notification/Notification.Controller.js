const notificationmodel = require("./Notification.model")

const list = async(req, res) => {
     try {

      const listdata = await notificationmodel.find()
       return res.json(listdata)
   } catch (error) {

      console.log(error);

      return res.json({
         message:error
      })
      
      
   }
}

const show = async(req, res) => {

    try {

        const { id } = req.params

        const showdata = await notificationmodel.findById({_id:id})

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

            notification_id,
            recipient_type,
            recipient_id,
            type,
            title,
            message,
            link,
            is_read,
            is_sent_email,
            is_sent_sms,
            sent_at,
            created_at


        } = req.body

        const save = await notificationmodel.create({

            notification_id,
            recipient_type,
            recipient_id,
            type,
            title,
            message,
            link,
            is_read,
            is_sent_email,
            is_sent_sms,
            sent_at,
            created_at

        })

         if(!save){
         return res.json({
            message:"Somthing went wrong!"
         })

        }

        return res.json({

            notification_id,
            recipient_type,
            recipient_id,
            type,
            title,
            message,
            link,
            is_read,
            is_sent_email,
            is_sent_sms,
            sent_at,
            created_at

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
            notification_id,
            recipient_type,
            recipient_id,
            type,
            title,
            message,
            link,
            is_read,
            is_sent_email,
            is_sent_sms,
            sent_at,
            created_at


        } = req.body

        return res.json({

            notification_id,
            recipient_type,
            recipient_id,
            type,
            title,
            message,
            link,
            is_read,
            is_sent_email,
            is_sent_sms,
            sent_at,
            created_at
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

        const deletedata = await notificationmodel.deleteOne({_id:id})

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