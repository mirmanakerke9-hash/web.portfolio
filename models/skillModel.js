
let skills = [
    {
        id: 1,
        name: "JavaScript",
        level: "Beginner",
        description: "Basic JavaScript programming."
    }
];

const getAll = () => skills;

const getById = (id) => {
    return skills.find(skill => skill.id === id);
};

const create = (data) => {
    const skill = {
        id: Date.now(),
        name: data.name.trim(),
        level: data.level.trim(),
        description: data.description.trim()
    };

    skills.push(skill);
    return skill;
};

const update = (id, data) => {
    const index = skills.findIndex(skill => skill.id === id);

    if (index === -1) {
        return null;
    }

    skills[index] = {
        id,
        name: data.name.trim(),
        level: data.level.trim(),
        description: data.description.trim()
    };

    return skills[index];
};

const remove = (id) => {
    const index = skills.findIndex(skill => skill.id === id);

    if (index === -1) {
        return null;
    }

    return skills.splice(index, 1)[0];
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
