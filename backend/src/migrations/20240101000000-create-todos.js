'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create ENUM types first
    await queryInterface.sequelize.query(
      `CREATE TYPE "enum_todos_priority" AS ENUM ('low', 'medium', 'high', 'urgent');`
    ).catch(() => {}); // ignore if already exists

    await queryInterface.createTable('todos', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        primaryKey: true,
      },
      title: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      completed: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      priority: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'medium',
        allowNull: false,
      },
      due_date: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      category: {
        type: Sequelize.STRING(100),
        defaultValue: 'general',
        allowNull: true,
      },
      tags: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: [],
      },
      position: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        allowNull: false,
      },
      color: {
        type: Sequelize.STRING(7),
        allowNull: true,
      },
      completed_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
    });

    // Add indexes
    await queryInterface.addIndex('todos', ['completed']);
    await queryInterface.addIndex('todos', ['priority']);
    await queryInterface.addIndex('todos', ['due_date']);
    await queryInterface.addIndex('todos', ['category']);
    await queryInterface.addIndex('todos', ['position']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('todos');
    await queryInterface.sequelize.query(
      `DROP TYPE IF EXISTS "enum_todos_priority";`
    );
  },
};
