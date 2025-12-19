module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    namaTugas: {
      type: DataTypes.STRING,
      allowNull: false
    },
    mataKuliah: DataTypes.STRING,
    deadline: DataTypes.DATEONLY,
    tingkatKesulitan: DataTypes.INTEGER,
    bobotNilai: DataTypes.INTEGER,
    estimasiWaktu: DataTypes.INTEGER,
    skorPrioritas: DataTypes.FLOAT,
    status: {
      type: DataTypes.STRING,
      defaultValue: 'belum'
    }
  });

  return Task;
};
