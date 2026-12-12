import test from 'node:test';
import assert from 'node:assert/strict';
import { allTools } from '../src/tools/index.mjs';

const getTool = (name) => {
  const tool = allTools.find(item => item.name === name);
  assert.ok(tool, `Tool ${name} must exist`);
  return tool;
};

test('Academic assistant registers all four tools', () => {
  assert.deepEqual(
    allTools.map(tool => tool.name),
    [
      'get_student_courses',
      'get_course_info',
      'get_course_deadlines',
      'create_study_plan'
    ]
  );
});

test('Get student courses returns three courses', async () => {
  const result = await getTool('get_student_courses').execute();
  assert.equal(result.length, 3);
  assert.ok(result.some(course => course.id === 'CSS4007'));
});

test('Get course info returns the requested course', async () => {
  const result = await getTool('get_course_info').execute({
    course_id: 'CSS4007'
  });

  assert.equal(result.id, 'CSS4007');
  assert.equal(result.name, 'AI Agents');
});

test('Get course info handles unknown course', async () => {
  const result = await getTool('get_course_info').execute({
    course_id: 'UNKNOWN'
  });

  assert.equal(result.error, 'Course not found');
});

test('Get all deadlines', async () => {
  const result = await getTool('get_course_deadlines').execute({});
  assert.equal(result.length, 3);
});

test('Filter deadlines by course', async () => {
  const result = await getTool('get_course_deadlines').execute({
    course_id: 'CSS4007'
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].task, 'Final project');
});

test('Study planner distributes tasks across available hours', async () => {
  const result = await getTool('create_study_plan').execute({
    tasks: [
      { title: 'AI project', deadline: '2026-12-25', hours: 4 },
      { title: 'Final report', deadline: '2026-12-28', hours: 3 }
    ],
    available_hours_per_day: 2
  });

  assert.equal(result.totalTasks, 2);
  assert.equal(result.totalStudyHours, 7);
  assert.equal(result.schedule.length, 4);
  assert.deepEqual(
    result.schedule.map(item => item.hours),
    [2, 2, 2, 1]
  );
});

test('Study planner rejects empty task lists', async () => {
  const result = await getTool('create_study_plan').execute({
    tasks: [],
    available_hours_per_day: 2
  });

  assert.ok(result.error);
});

test('Study planner rejects invalid daily hours', async () => {
  const result = await getTool('create_study_plan').execute({
    tasks: [{ title: 'Project', deadline: '2026-12-25', hours: 2 }],
    available_hours_per_day: 0
  });

  assert.ok(result.error);
});

test('Study planner rejects invalid task data', async () => {
  const result = await getTool('create_study_plan').execute({
    tasks: [{ title: 'Project', deadline: 'invalid-date', hours: 2 }],
    available_hours_per_day: 2
  });

  assert.ok(result.error);
});
