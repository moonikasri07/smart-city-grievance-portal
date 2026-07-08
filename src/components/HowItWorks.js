import React from 'react';

const e = React.createElement;

const steps = [
  {
    title: 'Municipal Administrator Portal',
    description: 'Manage civic service requests, assign engineers, and oversee grievance resolution workflows.',
    icon: 'https://cdn-icons-png.flaticon.com/512/3059/3059001.png',
  },
  {
    title: 'Engineer Application',
    description: 'Receive assignments, update work progress, and close complaints efficiently from the field.',
    icon: 'https://cdn-icons-png.flaticon.com/512/1484/1484829.png',
  },
  {
    title: 'Citizen Application',
    description: 'Submit grievances, track status, and stay informed through a simple citizen interface.',
    icon: 'https://cdn-icons-png.flaticon.com/512/552/552721.png',
  },
  {
    title: 'Ranking & Rating Portal',
    description: 'Review service performance and help improve city services with ranking and feedback.',
    icon: 'https://cdn-icons-png.flaticon.com/512/889/889101.png',
  },
];

function HowItWorks() {
  return e(
    'section',
    { className: 'how-it-works-section' },
    e('span', { className: 'how-it-works-shape shape-1' }),
    e('span', { className: 'how-it-works-shape shape-2' }),
    e(
      'div',
      { className: 'how-it-works-inner' },
      e('div', { className: 'section-header' },
        e('h2', null, 'How It Works'),
        e('p', { className: 'section-subtitle' }, 'A streamlined grievance management flow for administrators, engineers, citizens, and reviewers.')
      ),
      e(
        'div',
        { className: 'how-it-works-grid' },
        steps.map((step) =>
          e(
            'article',
            { className: 'how-item', key: step.title },
            e(
              'div',
              { className: 'how-item-icon' },
              e('img', {
                src: step.icon,
                alt: step.title,
                loading: 'lazy',
              })
            ),
            e('h3', { className: 'how-item-title' }, step.title),
            e('p', { className: 'how-item-description' }, step.description)
          )
        )
      )
    )
  );
}

export default HowItWorks;
