const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite')
});

const Student = require('./student')(sequelize, DataTypes);
const Task = require('./task')(sequelize, DataTypes);

Student.hasMany(Task, { foreignKey: 'studentId' });
Task.belongsTo(Student, { foreignKey: 'studentId' });

module.exports = { sequelize, Student, Task };
