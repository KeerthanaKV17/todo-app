const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Todo = sequelize.define('Todo', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(500),
    allowNull: false,
    validate: { notEmpty: true, len: [1, 500] },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull: false,
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium',
    allowNull: false,
  },
  due_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: true,
    defaultValue: 'general',
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  position: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false,
  },
  color: {
    type: DataTypes.STRING(7),
    allowNull: true,
    defaultValue: null,
  },
  completed_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  tableName: 'todos',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['completed'] },
    { fields: ['priority'] },
    { fields: ['due_date'] },
    { fields: ['category'] },
    { fields: ['position'] },
  ],
  hooks: {
    beforeUpdate: (todo) => {
      if (todo.changed('completed') && todo.completed) {
        todo.completed_at = new Date();
      } else if (todo.changed('completed') && !todo.completed) {
        todo.completed_at = null;
      }
    },
  },
});

module.exports = Todo;
