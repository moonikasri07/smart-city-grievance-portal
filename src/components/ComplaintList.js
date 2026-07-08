import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const e = React.createElement;

function ComplaintList({ complaints }) {
  return e(
    'main',
    { className: 'page-shell' },
    e(
      'section',
      { className: 'list-card' },
      e('h2', null, 'All Grievances'),
      e('p', null, 'Browse the complaints filed by citizens and monitor their resolution status.'),
      e(
        'div',
        { className: 'complaint-grid' },
        complaints.length === 0
          ? e(
              'div',
              { className: 'complaint-card' },
              e('p', null, 'No complaints have been submitted yet.')
            )
          : complaints.map((complaint) =>
              e(
                'article',
                { key: complaint.id, className: 'complaint-card' },
                e(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      flexWrap: 'wrap',
                    },
                  },
                  e(
                    'div',
                    null,
                    e('h3', null, complaint.title),
                    e('small', null, complaint.location)
                  ),
                  e(StatusBadge, { status: complaint.status })
                ),
                e('p', null, `${complaint.description.slice(0, 120)}...`),
                e(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                    },
                  },
                  e('small', null, `Filed on ${complaint.createdAt}`),
                  e(Link, { to: `/complaint/${complaint.id}` }, 'View details')
                )
              )
            )
      )
    )
  );
}

export default ComplaintList;
