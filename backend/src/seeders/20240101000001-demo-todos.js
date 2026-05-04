'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    const tomorrow = new Date(now); tomorrow.setDate(now.getDate() + 1);
    const nextWeek = new Date(now); nextWeek.setDate(now.getDate() + 7);
    const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);

    await queryInterface.bulkInsert('todos', [
      {
        id: uuidv4(),
        title: 'Design system setup',
        description: 'Set up Tailwind CSS config and design tokens for the new project',
        completed: true,
        priority: 'high',
        due_date: yesterday,
        category: 'work',
        tags: JSON.stringify(['design', 'frontend']).replace(/\[/, '{').replace(/\]/, '}'),
        position: 0,
        color: '#6366f1',
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'Write unit tests for API endpoints',
        description: 'Cover all CRUD operations with Jest + Supertest',
        completed: false,
        priority: 'urgent',
        due_date: tomorrow,
        category: 'work',
        tags: JSON.stringify(['testing', 'backend']).replace(/\[/, '{').replace(/\]/, '}'),
        position: 1,
        color: '#ef4444',
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'Buy groceries',
        description: 'Milk, eggs, bread, coffee beans, avocados',
        completed: false,
        priority: 'medium',
        due_date: tomorrow,
        category: 'personal',
        tags: JSON.stringify(['errands']).replace(/\[/, '{').replace(/\]/, '}'),
        position: 2,
        color: '#10b981',
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'Read "Clean Code" chapter 5',
        description: 'Take notes and summarize key concepts',
        completed: false,
        priority: 'low',
        due_date: nextWeek,
        category: 'learning',
        tags: JSON.stringify(['books', 'programming']).replace(/\[/, '{').replace(/\]/, '}'),
        position: 3,
        color: '#f59e0b',
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'Morning workout',
        description: '30 min cardio + strength training',
        completed: false,
        priority: 'medium',
        due_date: tomorrow,
        category: 'health',
        tags: JSON.stringify(['fitness', 'routine']).replace(/\[/, '{').replace(/\]/, '}'),
        position: 4,
        color: '#8b5cf6',
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        title: 'Review pull requests',
        description: 'Review and merge 3 open PRs from the team',
        completed: false,
        priority: 'high',
        due_date: now,
        category: 'work',
        tags: JSON.stringify(['code-review', 'team']).replace(/\[/, '{').replace(/\]/, '}'),
        position: 5,
        color: null,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('todos', null, {});
  },
};
