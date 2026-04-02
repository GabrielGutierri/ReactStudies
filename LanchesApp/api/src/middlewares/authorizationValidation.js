const authorizationModel = require('../model/authorizationModel');

async function authorizationValidation(req, res, next) {
    console.log(req.body);
    const { ra, date, quantity } = req.body;
    const { raQuery, dateQuery } = req.query;
    let isUpdate = raQuery != null && dateQuery != null;

    if (!ra)
        return res.status(400).json({ error: 'Please provide the RA' });

    if (!quantity || quantity > 3 || quantity <= 0)
        return res.status(400).json({ error: 'Quantity is required, must be positive and at most 3' });

    if (!date) {
        return res.status(400).json({ error: 'Please provide the date' });
    }

    if (isUpdate) {
        if (ra && Number.parseInt(raQuery) != Number.parseInt(ra))
            return res.status(400).json({ error: 'RA in the parameter differs from the RA in the request body' });

        // Check if a record to update exists for the given date
        let count = (await authorizationModel.countDocuments({ "ra": ra, "date": date }));
        let exists = count >= 1;

        if (!exists)
            return res.status(400).json({ error: 'No record found to update' });
    } else {
        // Check if a record already exists for the given date
        let count = (await authorizationModel.countDocuments({ "ra": ra, "date": date }));
        let exists = count >= 1;

        if (exists)
            return res.status(400).json({ error: 'The student has already been added for this date' });
    }

    return next();
}

module.exports = authorizationValidation;
