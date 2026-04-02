const studentModel = require('../model/studentModel');

async function studentValidation(req, res, next) {
    console.log(req.body);
    const { ra, name, photo } = req.body;

    let isUpdate = req.params.ra != null;

    if (!ra)
        return res.status(400).json({ error: 'Please provide the RA' });

    if (!name || name.length < 2)
        return res.status(400).json({ error: 'Please provide a name with at least 2 characters' });

    // if (!photo)
    //     return res.status(400).json({ error: 'Photo is required' });

    if (isUpdate) {
        if (ra && Number.parseInt(req.params.ra) != Number.parseInt(ra))
            return res.status(400).json({ error: 'RA in the parameter differs from the RA in the request body' });

        let count = (await studentModel.countDocuments({ "ra": req.params.ra }));
        let exists = count >= 1;

        if (!exists)
            return res.status(400).json({ error: 'No record found for the provided RA' });
    } else {
        if (!ra)
            return res.status(400).json({ error: 'Please provide the RA' });

        let exists = (await studentModel.countDocuments({ "ra": ra })) >= 1;
        if (exists)
            return res.status(400).json({ error: 'A student with this RA is already registered' });
    }

    return next();
}

module.exports = studentValidation;
