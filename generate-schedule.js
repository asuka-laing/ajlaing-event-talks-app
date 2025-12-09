const fs = require('fs');

const talks = [
  {
    title: 'The Future of JavaScript',
    speakers: ['Jane Doe'],
    categories: ['JavaScript', 'Web'],
    description: 'An in-depth look at the upcoming features in ECMAScript and how they will shape the future of web development.',
  },
  {
    title: 'Building Scalable APIs with GraphQL',
    speakers: ['John Smith'],
    categories: ['API', 'GraphQL', 'Web'],
    description: 'Learn how to design and build scalable and efficient APIs using GraphQL, with a focus on performance and best practices.',
  },
  {
    title: 'Introduction to Machine Learning with Python',
    speakers: ['Emily White'],
    categories: ['AI', 'Machine Learning', 'Python'],
    description: 'A beginner-friendly introduction to the world of machine learning using Python and popular libraries like Scikit-learn and TensorFlow.',
  },
  {
    title: 'The Power of Serverless Architectures',
    speakers: ['Michael Green', 'Jessica Brown'],
    categories: ['Cloud', 'Serverless'],
    description: 'Discover the benefits of serverless computing and learn how to build and deploy applications without managing servers.',
  },
  {
    title: 'Cybersecurity in the Modern Age',
    speakers: ['David Black'],
    categories: ['Security', 'Cybersecurity'],
    description: 'An overview of the current cybersecurity landscape and how to protect your applications and data from emerging threats.',
  },
  {
    title: 'UI/UX Design for Developers',
    speakers: ['Sarah Blue'],
    categories: ['Design', 'UI/UX'],
    description: 'Learn the fundamentals of UI/UX design and how to create intuitive and user-friendly interfaces for your applications.',
  },
];

const schedule = [];
let currentTime = new Date();
currentTime.setHours(10, 0, 0, 0);

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

talks.forEach((talk, index) => {
  const startTime = new Date(currentTime);
  const endTime = new Date(currentTime.getTime() + 60 * 60 * 1000);

  schedule.push({
    type: 'talk',
    startTime: formatTime(startTime),
    endTime: formatTime(endTime),
    ...talk,
  });

  currentTime = endTime;

  if (index === 2) {
    const lunchStartTime = new Date(currentTime);
    const lunchEndTime = new Date(currentTime.getTime() + 60 * 60 * 1000);
    schedule.push({
      type: 'break',
      title: 'Lunch Break',
      startTime: formatTime(lunchStartTime),
      endTime: formatTime(lunchEndTime),
    });
    currentTime = lunchEndTime;
  } else if (index < talks.length - 1) {
    const breakStartTime = new Date(currentTime);
    const breakEndTime = new Date(currentTime.getTime() + 10 * 60 * 1000);
    schedule.push({
      type: 'break',
      title: 'Break',
      startTime: formatTime(breakStartTime),
      endTime: formatTime(breakEndTime),
    });
    currentTime = breakEndTime;
  }
});

fs.writeFileSync('schedule.json', JSON.stringify(schedule, null, 2));

console.log('schedule.json generated successfully!');
