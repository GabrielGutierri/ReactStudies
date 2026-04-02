const authorizationModel = require('../model/authorizationModel');

class AuthorizationController {
    async create(req, res) {
        const { ra, date, quantity } = req.body;

        const authorization = new authorizationModel({ ra, date, quantity, delivered: false });

        await authorization
            .save()
            .then(response => {
                return res.status(201).json(response);
            })
            .catch(error => {
                return res.status(500).json(error);
            });
    }

    async update(req, res) {
        const { ra, date, quantity } = req.body;

        const updatedAuthorization = await authorizationModel.findOneAndUpdate(
            { ra, date },
            { quantity },
            { new: true }
        );

        if (!updatedAuthorization) {
            return res.status(404).json({ error: 'Authorization not found.' });
        }

        return res.status(200).json(updatedAuthorization);
    }

    async markAsDelivered(req, res) {
        const { ra, date } = req.body;

        const updatedAuthorization = await authorizationModel.findOneAndUpdate(
            { ra, date },
            { delivered: true },
            { new: true }
        );

        if (!updatedAuthorization) {
            return res.status(404).json({ error: 'Authorization not found.' });
        }

        return res.status(200).json(updatedAuthorization);
    }

    async delete(req, res) {
        const { ra, date } = req.query;

        const deletedAuthorization = await authorizationModel.findOneAndDelete({ ra, date });

        if (!deletedAuthorization) {
            return res.status(404).json({ error: 'Authorization not found.' });
        }

        return res.status(200).json({ message: 'Authorization deleted successfully.' });
    }

    async list(req, res) {
        const { date } = req.query;
        try {
            const authorizedStudents = await authorizationModel.find({ date, delivered: false });
            return res.status(200).json(authorizedStudents);
        } catch (error) {
            return res.status(500).json({ error: 'Error fetching authorizations', details: error });
        }
    }

    async listDelivered(req, res) {
        const { date } = req.query;
        try {
            const authorizedStudents = await authorizationModel.find({ date, delivered: true });
            return res.status(200).json(authorizedStudents);
        } catch (error) {
            return res.status(500).json({ error: 'Error fetching authorizations', details: error });
        }
    }
}

module.exports = new AuthorizationController();
