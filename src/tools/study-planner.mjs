export const studyPlannerTool = {
  name: 'create_study_plan',
  definition: {
    type: 'function',
    function: {
      name: 'create_study_plan',
      description: 'Create a study schedule based on tasks, deadlines and available daily study hours.',
      parameters: {
        type: 'object',
        properties: {
          tasks: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                deadline: { type: 'string', description: 'Date in YYYY-MM-DD format' },
                hours: { type: 'number', description: 'Estimated study hours' }
              },
              required: ['title', 'deadline', 'hours'],
              additionalProperties: false
            }
          },
          available_hours_per_day: {
            type: 'number',
            description: 'Available study hours per day'
          }
        },
        required: ['tasks', 'available_hours_per_day'],
        additionalProperties: false
      }
    }
  },

  execute: async ({ tasks, available_hours_per_day }) => {
    if (!Array.isArray(tasks) || tasks.length === 0) {
      return { error: 'At least one task is required' };
    }

    if (!Number.isFinite(available_hours_per_day) || available_hours_per_day <= 0) {
      return { error: 'Available hours must be greater than zero' };
    }

    const sorted = [...tasks].sort(
      (a, b) => new Date(a.deadline) - new Date(b.deadline)
    );

    const plan = [];
    let day = 1;
    let remaining = available_hours_per_day;

    for (const task of sorted) {
      if (
        typeof task.title !== 'string' ||
        !Number.isFinite(task.hours) ||
        task.hours <= 0 ||
        Number.isNaN(Date.parse(task.deadline))
      ) {
        return { error: 'Each task needs a title, valid deadline and positive hours' };
      }

      let hoursLeft = task.hours;

      while (hoursLeft > 0) {
        if (remaining <= 0) {
          day++;
          remaining = available_hours_per_day;
        }

        const allocated = Math.min(hoursLeft, remaining);

        plan.push({
          day,
          task: task.title,
          hours: allocated,
          deadline: task.deadline
        });

        hoursLeft -= allocated;
        remaining -= allocated;
      }
    }

    return {
      totalTasks: tasks.length,
      totalStudyHours: tasks.reduce((sum, task) => sum + task.hours, 0),
      availableHoursPerDay: available_hours_per_day,
      schedule: plan
    };
  }
};
