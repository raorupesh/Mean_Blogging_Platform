import { NewCallRequestEmail, CallRequestDeclinedEmail, CallRequestConfirmedEmail } from '@/components/calls/call-request-email';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * @swagger
 * /api/email:
 *   post:
 *     summary: Send email notifications
 *     tags: [Email]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - to
 *               - subject
 *               - react
 *               - template
 *             properties:
 *               to:
 *                 type: string
 *                 format: email
 *               subject:
 *                 type: string
 *               from:
 *                 type: string
 *                 format: email
 *               template:
 *                 type: string
 *                 enum: [NewCallRequestEmail, CallRequestConfirmedEmail, CallRequestDeclinedEmail]
 *               react:
 *                 type: object
 *                 properties:
 *                   authorName:
 *                     type: string
 *                   requesterName:
 *                     type: string
 *                   date:
 *                     type: string
 *                   time:
 *                     type: string
 *                   message:
 *                     type: string
 *                   confirmUrl:
 *                     type: string
 *                   declineUrl:
 *                     type: string
 *     responses:
 *       200:
 *         description: Email sent successfully
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
export async function POST(request: Request) {
    try {
        const { to, subject, react, from, template, ...restParams } = await request.json();

        // Send React email
        const { authorName, requesterName, date, time, message, confirmUrl, declineUrl } = react;

        let emailTemplate;
        switch (template) {
            case 'CallRequestConfirmedEmail':
                emailTemplate = await CallRequestConfirmedEmail({
                    authorName,
                    requesterName,
                    date,
                    time,
                    message,
                    confirmUrl,
                    declineUrl,
                });
                break;
            case 'CallRequestDeclinedEmail':
                emailTemplate = await CallRequestDeclinedEmail({
                    authorName,
                    requesterName,
                    date,
                    time,
                    message,
                    confirmUrl,
                    declineUrl,
                });
                break;
            default:
                emailTemplate = await NewCallRequestEmail({
                    authorName,
                    requesterName,
                    date,
                    time,
                    message,
                    confirmUrl,
                    declineUrl,
                });
        }

        const { data, error } = await resend.emails.send({
            from: from || 'Mean Inc <no-reply@nandanvarma.com>',
            to,
            subject,
            react: emailTemplate,
            ...restParams
        });

        if (error) {
            return Response.json({ error }, { status: 500 });
        }

        return Response.json(data);
    } catch (error) {
        return Response.json({ error }, { status: 500 });
    }
}