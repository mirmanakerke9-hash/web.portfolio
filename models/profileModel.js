
let profiles = [
    {
        id: 1,
        name: "Akerke",
        email: "akerke@example.com",
        professionalTitle: "Software Developer",
        biography: "I am interested in programming and web development."
    }
];

const getAll = () => profiles;

const getById = (id) => {
    return profiles.find(profile => profile.id === id);
};

const create = (data) => {
    const profile = {
        id: Date.now(),
        name: data.name.trim(),
        email: data.email.trim(),
        professionalTitle: data.professionalTitle.trim(),
        biography: data.biography.trim()
    };

    profiles.push(profile);
    return profile;
};

const update = (id, data) => {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    profiles[index] = {
        id,
        name: data.name.trim(),
        email: data.email.trim(),
        professionalTitle: data.professionalTitle.trim(),
        biography: data.biography.trim()
    };

    return profiles[index];
};

const remove = (id) => {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    return profiles.splice(index, 1)[0];
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
