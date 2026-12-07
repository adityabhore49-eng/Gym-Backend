const Trainermodel = require("./Trainers.model")

const list = async (req, res) => {
    try {

        const listdata = await Trainermodel.find()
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

        const showdata = await Trainermodel.findById({ _id: id })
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
            first_name,
            last_name,
            email,
            phone,
            specialization,
            certifications,
            experience_years,
            bio,
            hourly_rate,
            commission_rate,
            working_hours_start,
            working_hours_end,
            days_available,
            max_clients,
            current_clients,
            is_active,
            rating,
            total_sessions_complete,
            created_at,
            updated_at
        } = req.body

        let parsedDays = days_available;
        if (typeof days_available === "string") {
            try {
                parsedDays = JSON.parse(days_available);
            } catch {
                parsedDays = days_available.split(",").map(d => d.trim()).filter(Boolean);
            }
        }

        const profileImageName = req.file ? req.file.filename : (req.body.profile_image || "");

        const save = await Trainermodel.create({
            first_name,
            last_name,
            email,
            phone,
            specialization,
            certifications,
            experience_years: experience_years ? Number(experience_years) : 0,
            bio,
            profile_image: profileImageName,
            hourly_rate: hourly_rate ? Number(hourly_rate) : 0,
            commission_rate: commission_rate ? Number(commission_rate) : 0,
            working_hours_start,
            working_hours_end,
            days_available: Array.isArray(parsedDays) ? parsedDays : [],
            max_clients: max_clients ? Number(max_clients) : 10,
            current_clients: current_clients ? Number(current_clients) : 0,
            is_active: is_active !== undefined ? is_active : true,
            rating: rating ? Number(rating) : 5,
            total_sessions_complete: total_sessions_complete ? Number(total_sessions_complete) : 0,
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
            message: "Error creating trainer",
            error: error.message
        })
    }
}

const updated = async (req, res) => {
    try {
        const { id } = req.params
        const {
            first_name,
            last_name,
            email,
            phone,
            specialization,
            certifications,
            experience_years,
            bio,    
            hourly_rate,
            commission_rate,
            working_hours_start,
            working_hours_end,
            days_available,
            max_clients,
            current_clients,
            is_active,
            rating,
            total_sessions_complete
        } = req.body

        let parsedDays = days_available;
        if (typeof days_available === "string") {
            try {
                parsedDays = JSON.parse(days_available);
            } catch {
                parsedDays = days_available.split(",").map(d => d.trim()).filter(Boolean);
            }
        }

        const updateData = {
            first_name,
            last_name,
            email,
            phone,
            specialization,
            certifications,
            experience_years: experience_years ? Number(experience_years) : 0,
            bio,
            hourly_rate: hourly_rate ? Number(hourly_rate) : 0,
            commission_rate: commission_rate ? Number(commission_rate) : 0,
            working_hours_start,
            working_hours_end,
            days_available: Array.isArray(parsedDays) ? parsedDays : [],
            max_clients: max_clients ? Number(max_clients) : 10,
            current_clients: current_clients ? Number(current_clients) : 0,
            is_active: is_active !== undefined ? is_active : true,
            rating: rating ? Number(rating) : 5,
            total_sessions_complete: total_sessions_complete ? Number(total_sessions_complete) : 0,
            updated_at: new Date().toISOString()
        }

        if (req.file) {
            updateData.profile_image = req.file.filename;
        }

        const updatetrainer = await Trainermodel.findByIdAndUpdate(id, updateData, { new: true })

        if (!updatetrainer) {
            return res.status(404).json({ message: "Trainer not found" })
        }

        return res.status(200).json(updatetrainer)

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Error updating trainer",
            error: error.message
        })
    }
}

const deleted = async (req, res) => {

    try {

        const { id } = req.params

        const deletedata = await Trainermodel.deleteOne({ _id: id })

        return res.json(deletedata)

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Error"
        })


    }
}


module.exports = {
    list,
    store,
    deleted,
    show,
    updated
}