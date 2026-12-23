
const Skill = require('../models/skillModel');

exports.getSkills = (req, res) => {
    return res.status(200).json(Skill.getAll());
};

exports.getSkill = (req, res) => {
    const id = Number(req.params.id);
    const skill = Skill.getById(id);

    if (!skill) {
        return res.status(404).json({
            error: 'Skill not found'
        });
    }

    return res.status(200).json(skill);
};

exports.createSkill = (req, res) => {
    const skill = Skill.create(req.body);

    return res.status(201).json(skill);
};

exports.updateSkill = (req, res) => {
    const id = Number(req.params.id);
    const skill = Skill.update(id, req.body);

    if (!skill) {
        return res.status(404).json({
            error: 'Skill not found'
        });
    }

    return res.status(200).json(skill);
};

exports.deleteSkill = (req, res) => {
    const id = Number(req.params.id);
    const skill = Skill.remove(id);

    if (!skill) {
        return res.status(404).json({
            error: 'Skill not found'
        });
    }

    return res.status(200).json({
        message: 'Skill deleted successfully',
        skill
    });
};
