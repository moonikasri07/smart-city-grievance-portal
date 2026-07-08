import React from 'react';
import { useParams, Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const e = React.createElement;

function ComplaintDetails({ complaints }) {
  const { id } = useParams();
  const complaint = complaints.find((item) => item.id === id);

  if (!complaint) {
    return e(
      'main',
      { className: 'page-shell' },
      e(
        'section',
        { className: 'detail-card' },
        e('h2', null, 'Complaint not found'),
        e('p', null, 'The complaint you requested does not exist or may have been removed.'),
        e(Link, { to: '/list' }, 'Return to complaint list')
      )
    );
  }

  return e(
    'main',
    { className: 'page-shell' },
    e(
      'section',
      { className: 'detail-card' },
      e(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          },
        },
        e(
          'div',
          null,
          e('h2', null, complaint.title),
          e('p', null, complaint.location)
        ),
        e(StatusBadge, { status: complaint.status })
      ),
      e(
        'dl',
        null,
        e('dt', null, 'Category'),
        e('dd', null, complaint.category),
        e('dt', null, 'Description'),
        e('dd', null, complaint.description),
        complaint.attachment &&
          e(
            React.Fragment,
            null,
            e('dt', null, 'Attachment / URL'),
            e(
              'dd',
              null,
              e(
                'a',
                { href: complaint.attachment, target: '_blank', rel: 'noreferrer' },
                complaint.attachment
              )
            )
          ),
        e('dt', null, 'Date filed'),
        e('dd', null, complaint.createdAt)
      ),
      e(
        'div',
        { className: 'status-timeline' },
        e('h3', null, 'Status timeline'),
        complaint.timeline.map((item, index) =>
          e(
            'div',
            { key: index, className: 'timeline-item' },
            e('strong', null, item.status),
            e('p', null, item.note),
            e('small', null, item.date)
          )
        )
      ),
      e(
        'div',
        { style: { marginTop: '1.5rem' } },
        e(Link, { to: '/list' }, 'Back to all complaints')
      )
    )
  );
}

export default ComplaintDetails;
