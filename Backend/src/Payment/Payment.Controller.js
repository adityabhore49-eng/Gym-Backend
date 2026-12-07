const Paymentmodel = require("./Payment.model");
const payment = require("./Payment.model")

const list = async(req, res) => {
    try {

      const listdata = await payment.find()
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

         const showdata = await payment.findById({_id:id})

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
            invoice_number,
            payment_date,
            amount,
            payment_method,
            payment_status,
            transaction_id,
            membership_plan_id,
            billing_cycle,
            payment_for,
            due_date,
            paid_through_date,
            discount_applied,
            late_fee,
            tax_amount,
            receipt_url,
            notes,
            created_at,
            updated_at


        } = req.body

        const save = await Paymentmodel.create({
            member_id,
            invoice_number: invoice_number || `INV-${Date.now()}`,
            payment_date: payment_date || new Date().toISOString(),
            amount: amount ? Number(amount) : 0,
            payment_method: payment_method || "Cash",
            payment_status: payment_status || "Paid",
            transaction_id: transaction_id || `TXN-${Date.now()}`,
            membership_plan_id,
            billing_cycle,
            payment_for,
            due_date,
            paid_through_date,
            discount_applied: discount_applied ? Number(discount_applied) : 0,
            late_fee: late_fee ? Number(late_fee) : 0,
            tax_amount: tax_amount ? Number(tax_amount) : 0,
            receipt_url,
            notes,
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
            message: "Error creating payment",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            member_id,
            invoice_number,
            payment_date,
            amount,
            payment_method,
            payment_status,
            transaction_id,
            membership_plan_id,
            billing_cycle,
            payment_for,
            due_date,
            paid_through_date,
            discount_applied,
            late_fee,
            tax_amount,
            receipt_url,
            notes
        } = req.body

        const updatepay = await Paymentmodel.findByIdAndUpdate(id, {
            member_id,
            invoice_number,
            payment_date,
            amount: amount ? Number(amount) : 0,
            payment_method,
            payment_status,
            transaction_id,
            membership_plan_id,
            billing_cycle,
            payment_for,
            due_date,
            paid_through_date,
            discount_applied: discount_applied ? Number(discount_applied) : 0,
            late_fee: late_fee ? Number(late_fee) : 0,
            tax_amount: tax_amount ? Number(tax_amount) : 0,
            receipt_url,
            notes,
            updated_at: new Date().toISOString()
        }, { new: true })

        if (!updatepay) {
            return res.status(404).json({ message: "Payment not found" })
        }

        return res.status(200).json(updatepay)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating payment",
            error: error.message
        })
    }
}

const deleted = async(req, res) => {

    try {

        const { id } = req.params

        const deletedata = await payment.deleteOne({_id:id})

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