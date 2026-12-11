const courses = [
  {
    id: 'AI101',
    name: 'Introduction to Artificial Intelligence',
    instructor: 'Dr. Smith',
    credits: 5,
    description: 'Fundamentals of artificial intelligence and intelligent agents.'
  },
  {
    id: 'CSS4007',
    name: 'AI Agents',
    instructor: 'Dr. Johnson',
    credits: 5,
    description: 'Design and implementation of autonomous AI agents.'
  },
  {
    id: 'CS301',
    name: 'Software Engineering',
    instructor: 'Dr. Brown',
    credits: 4,
    description: 'Software development methods and project management.'
  }
];

const deadlines = [
  { course_id: 'AI101', task: 'AI project', date: '2026-12-25' },
  { course_id: 'CSS4007', task: 'Final project', date: '2026-12-28' },
  { course_id: 'CS301', task: 'Final report', date: '2026-12-30' }
];

export const academicTools = [
  {
    name: 'get_student_courses',
    definition: {
      type: 'function',
      function: {
        name: 'get_student_courses',
        description: 'Get the list of student courses.',
        parameters: {
          type: 'object',
          properties: {},
          required: []
        }
      }
    },
    execute: async () => courses
  },
  {
    name: 'get_course_info',
    definition: {
      type: 'function',
      function: {
        name: 'get_course_info',
        description: 'Get information about a specific course.',
        parameters: {
          type: 'object',
          properties: {
            course_id: {
              type: 'string',
              description: 'Course ID, for example AI101'
            }
          },
          required: ['course_id']
        }
      }
    },
    execute: async ({ course_id }) => {
      const course = courses.find(
        item => item.id.toLowerCase() === course_id?.toLowerCase()
      );
      return course || { error: 'Course not found' };
    }
  },
  {
    name: 'get_course_deadlines',
    definition: {
      type: 'function',
      function: {
        name: 'get_course_deadlines',
        description: 'Get upcoming academic deadlines.',
        parameters: {
          type: 'object',
          properties: {
            course_id: {
              type: 'string',
              description: 'Optional course ID'
            }
          },
          required: []
        }
      }
    },
    execute: async ({ course_id } = {}) => {
      if (!course_id) return deadlines;
      return deadlines.filter(
        item => item.course_id.toLowerCase() === course_id.toLowerCase()
      );
    }
  }
];
