module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    nama: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: DataTypes.STRING
  });

  return Student;
};
