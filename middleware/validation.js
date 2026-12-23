
exports.validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;

    if (!name?.trim() || !email?.trim() ||
        !professionalTitle?.trim() || !biography?.trim()) {
        return res.status(400).json({
            error: 'All profile fields are required'
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return res.status(400).json({
            error: 'Invalid email format'
        });
    }

    next();
};

exports.validateSkill = (req, res, next) => {
    const { name, level, description } = req.body;

    if (!name?.trim() || !level?.trim() || !description?.trim()) {
        return res.status(400).json({
            error: 'All skill fields are required'
        });
    }

    next();
};
