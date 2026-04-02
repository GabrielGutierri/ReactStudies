const studentModel = require('../model/studentModel');

class StudentController {
    async create(req, res) {
        const { ra, name } = req.body;

        const student = new studentModel({
            ra,
            name,
            photo: req.file?.buffer
        });
        await student
            .save()
            .then(response => {
                return res.status(200).json(response);
            })
            .catch(error => {
                return res.status(500).json(error);
            });
    }

    async getAll(req, res) {
        try {
            const students = await studentModel.find().sort('ra');

            const studentsWithBase64 = students.map(student => {
                const studentObj = student.toObject();
                // Access the buffer correctly
                studentObj.photo = studentObj.photo?.buffer?.toString('base64') || null;
                return studentObj;
            });

            return res.status(200).json(studentsWithBase64);
        } catch (error) {
            return res.status(500).json(error);
        }
    }

    async get(req, res) {
        await studentModel.findOne({ "ra": req.params.ra })
            .then(response => { return res.status(200).json(response) })
            .catch(error => { return res.status(500).json(error) });
    }

    async update(req, res) {
        try {
            const { ra, name } = req.body;
            const updatedData = {
                name,
            };

            if (req.file?.buffer) {
                updatedData.photo = req.file.buffer;
            }

            const updatedStudent = await studentModel.findOneAndUpdate(
                { ra: Number.parseInt(ra) },
                updatedData,
                { new: true }
            );
            return res.status(200).json(updatedStudent);
        } catch (error) {
            console.error(error);
            return res.status(500).json(error);
        }
    }

    async delete(req, res) {
        await studentModel.findOneAndDelete({ "ra": req.params.ra })
            .then(response => { return res.status(200).json(response) })
            .catch(error => { return res.status(500).json(error) });
    }
}

module.exports = new StudentController();
