import * as React from 'react';

interface EmailTemplateProps {
  authorName: string;
  requesterName: string;
  date: string;
  time: string;
  message: string;
  confirmUrl: string;
  declineUrl: string;
}

export const NewCallRequestEmail: React.FC<Readonly<EmailTemplateProps>> = ({
  authorName,
  requesterName,
  date,
  time,
  message,
  confirmUrl,
  declineUrl,
}) => (
  <div style={{ fontFamily: 'Inter, Helvetica, Arial, sans-serif', maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', padding: '30px' }}>
    <div style={{ textAlign: 'center', marginBottom: '25px' }}>
      <h1 style={{ color: '#333', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>Mean Inc</h1>
      <p style={{ color: '#666', margin: '5px 0 0', fontSize: '14px' }}>Seattle, WA 98122</p>
    </div>
    
    <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '6px', marginBottom: '25px', borderLeft: '4px solid #4a6cf7' }}>
      <h2 style={{ color: '#333', margin: '0 0 15px', fontSize: '22px' }}>New Call Request</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444' }}>Hello {authorName},</p>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444' }}>{requesterName} has requested to schedule a call with you.</p>
    </div>
    
    <div style={{ margin: '25px 0', padding: '20px', border: '1px solid #e1e4e8', borderRadius: '6px', backgroundColor: '#f9f9f9' }}>
      <p style={{ margin: '10px 0', fontSize: '16px', color: '#333' }}><strong>📅 Date:</strong> {date}</p>
      <p style={{ margin: '10px 0', fontSize: '16px', color: '#333' }}><strong>⏰ Time:</strong> {time}</p>
      <div style={{ margin: '15px 0', padding: '15px', backgroundColor: '#fff', borderRadius: '5px', border: '1px solid #eee' }}>
        <p style={{ margin: '0 0 8px', fontSize: '16px', color: '#333' }}><strong>💬 Message:</strong></p>
        <p style={{ margin: '0', fontSize: '16px', color: '#555', fontStyle: message ? 'normal' : 'italic' }}>{message || "No message provided"}</p>
      </div>
    </div>
    
    <div style={{ margin: '30px 0', textAlign: 'center' }}>
      <a href={confirmUrl} style={{ display: 'inline-block', padding: '12px 24px', backgroundColor: '#4a6cf7', color: 'white', textDecoration: 'none', borderRadius: '6px', marginRight: '15px', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>Confirm Call</a>
      <a href={declineUrl} style={{ display: 'inline-block', padding: '12px 24px', backgroundColor: '#ffffff', color: '#f44336', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '16px', border: '1px solid #f44336', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)' }}>Decline</a>
    </div>
    
    <div style={{ marginTop: '40px', borderTop: '1px solid #eee', paddingTop: '20px', textAlign: 'center' }}>
      <p style={{ fontSize: '16px', color: '#666', margin: '5px 0' }}>Thank you,</p>
      <p style={{ fontSize: '16px', color: '#333', fontWeight: 'bold', margin: '5px 0' }}>Mean Inc Team</p>
      <p style={{ fontSize: '14px', color: '#999', margin: '15px 0 0' }}>Seattle, WA 98122 • <a href="https://m.nandan.fyi" style={{ color: '#4a6cf7', textDecoration: 'none' }}>m.nandan.fyi</a></p>
    </div>
  </div>
);

export const CallRequestDeclinedEmail: React.FC<Readonly<EmailTemplateProps>> = ({
  authorName,
  requesterName,
  date,
  time,
  message,
}) => (
  <div style={{ fontFamily: 'Inter, Helvetica, Arial, sans-serif', maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', padding: '30px' }}>
    <div style={{ textAlign: 'center', marginBottom: '25px' }}>
      <h1 style={{ color: '#333', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>Mean Inc</h1>
      <p style={{ color: '#666', margin: '5px 0 0', fontSize: '14px' }}>Seattle, WA 98122</p>
    </div>
    
    <div style={{ backgroundColor: '#fef8f8', padding: '20px', borderRadius: '6px', marginBottom: '25px', borderLeft: '4px solid #f44336' }}>
      <h2 style={{ color: '#333', margin: '0 0 15px', fontSize: '22px' }}>Call Request Declined</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444' }}>Hello {authorName},</p>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444' }}>{requesterName} has declined your call request scheduled for {date} at {time}.</p>
    </div>
    
    <div style={{ margin: '25px 0', padding: '20px', border: '1px solid #e1e4e8', borderRadius: '6px', backgroundColor: '#f9f9f9' }}>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#555' }}>You may want to reach out to reschedule at a more convenient time.</p>
    </div>
    
    <div style={{ marginTop: '40px', borderTop: '1px solid #eee', paddingTop: '20px', textAlign: 'center' }}>
      <p style={{ fontSize: '16px', color: '#666', margin: '5px 0' }}>Thank you,</p>
      <p style={{ fontSize: '16px', color: '#333', fontWeight: 'bold', margin: '5px 0' }}>Mean Inc Team</p>
      <p style={{ fontSize: '14px', color: '#999', margin: '15px 0 0' }}>Seattle, WA 98122 • <a href="https://m.nandan.fyi" style={{ color: '#4a6cf7', textDecoration: 'none' }}>m.nandan.fyi</a></p>
    </div>
  </div>
);

export const CallRequestConfirmedEmail: React.FC<Readonly<EmailTemplateProps>> = ({
  authorName,
  requesterName,
  date,
  time,
  message,
}) => (
  <div style={{ fontFamily: 'Inter, Helvetica, Arial, sans-serif', maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', padding: '30px' }}>
    <div style={{ textAlign: 'center', marginBottom: '25px' }}>
      <h1 style={{ color: '#333', margin: '0', fontSize: '28px', fontWeight: 'bold' }}>Mean Inc</h1>
      <p style={{ color: '#666', margin: '5px 0 0', fontSize: '14px' }}>Seattle, WA 98122</p>
    </div>
    
    <div style={{ backgroundColor: '#f2f9f2', padding: '20px', borderRadius: '6px', marginBottom: '25px', borderLeft: '4px solid #4CAF50' }}>
      <h2 style={{ color: '#333', margin: '0 0 15px', fontSize: '22px' }}>Call Request Confirmed</h2>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444' }}>Hello {authorName},</p>
      <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444' }}>{requesterName} has confirmed your call request.</p>
    </div>
    
    <div style={{ margin: '25px 0', padding: '20px', border: '1px solid #e1e4e8', borderRadius: '6px', backgroundColor: '#f9f9f9' }}>
      <p style={{ margin: '10px 0', fontSize: '16px', color: '#333' }}><strong>📅 Date:</strong> {date}</p>
      <p style={{ margin: '10px 0', fontSize: '16px', color: '#333' }}><strong>⏰ Time:</strong> {time}</p>
      {message && (
        <div style={{ margin: '15px 0', padding: '15px', backgroundColor: '#fff', borderRadius: '5px', border: '1px solid #eee' }}>
          <p style={{ margin: '0 0 8px', fontSize: '16px', color: '#333' }}><strong>💬 Original Message:</strong></p>
          <p style={{ margin: '0', fontSize: '16px', color: '#555' }}>{message}</p>
        </div>
      )}
    </div>
    
    <div style={{ marginTop: '40px', borderTop: '1px solid #eee', paddingTop: '20px', textAlign: 'center' }}>
      <p style={{ fontSize: '16px', color: '#666', margin: '5px 0' }}>Thank you,</p>
      <p style={{ fontSize: '16px', color: '#333', fontWeight: 'bold', margin: '5px 0' }}>Mean Inc Team</p>
      <p style={{ fontSize: '14px', color: '#999', margin: '15px 0 0' }}>Seattle, WA 98122 • <a href="https://m.nandan.fyi" style={{ color: '#4a6cf7', textDecoration: 'none' }}>m.nandan.fyi</a></p>
    </div>
  </div>
);
