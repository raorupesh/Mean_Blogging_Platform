// Email service for sending notifications and communications using Resend and React email templates

import React from 'react';
import { NewCallRequestEmail, CallRequestDeclinedEmail, CallRequestConfirmedEmail } from '@/components/calls/call-request-email';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailData {
  to: string;
  subject: string;
  react: React.ReactElement | any;
  from?: string;
}

export interface CallRequestEmailData {
  requesterName: string;
  requesterEmail: string;
  authorName: string;
  authorEmail: string;
  scheduledDate: string;
  scheduledTime: string;
  message?: string;
  confirmUrl?: string;
  declineUrl?: string;
}

export class EmailService {
  static async sendEmail(data: EmailData) {
    try {
      const { data: result, error } = await resend.emails.send({
        from: data.from || 'Mean Inc <no-reply@nandanvarma.com>',
        to: data.to,
        subject: data.subject,
        react: data.react,
      });

      if (error) {
        console.error('Error sending email:', error);
        return { success: false, error };
      }

      return { success: true, messageId: result?.id };
    } catch (error) {
      console.error('Error sending email:', error);
      return { success: false, error };
    }
  }

  static async sendCallRequestEmail(data: CallRequestEmailData) {
    const emailTemplate = NewCallRequestEmail({
      authorName: data.authorName,
      requesterName: data.requesterName,
      date: data.scheduledDate,
      time: data.scheduledTime,
      message: data.message || '',
      confirmUrl: data.confirmUrl || '',
      declineUrl: data.declineUrl || '',
    });

    const emailData: EmailData = {
      to: data.authorEmail,
      subject: `New Call Request from ${data.requesterName}`,
      react: emailTemplate,
    };

    return await this.sendEmail(emailData);
  }

  static async sendCallStatusUpdateEmail(
    recipientEmail: string,
    recipientName: string,
    requesterName: string,
    status: 'confirmed' | 'declined',
    scheduledDate: string,
    scheduledTime: string,
    message?: string
  ) {
    let emailTemplate;
    let subject: string;

    if (status === 'confirmed') {
      emailTemplate = CallRequestConfirmedEmail({
        authorName: recipientName,
        requesterName: requesterName,
        date: scheduledDate,
        time: scheduledTime,
        message: message || '',
        confirmUrl: '',
        declineUrl: '',
      });
      subject = 'Call Request Confirmed';
    } else {
      emailTemplate = CallRequestDeclinedEmail({
        authorName: recipientName,
        requesterName: requesterName,
        date: scheduledDate,
        time: scheduledTime,
        message: message || '',
        confirmUrl: '',
        declineUrl: '',
      });
      subject = 'Call Request Declined';
    }

    const emailData: EmailData = {
      to: recipientEmail,
      subject: subject,
      react: emailTemplate,
    };

    return await this.sendEmail(emailData);
  }
}