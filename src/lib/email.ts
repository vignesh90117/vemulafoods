import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey && resendApiKey !== '' ? new Resend(resendApiKey) : null;

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams) {
  const senderEmail = process.env.SENDER_EMAIL || 'info@vemulafoods.com';

  if (resend) {
    try {
      const response = await resend.emails.send({
        from: `Vemula Foods <${senderEmail}>`,
        to,
        subject,
        html,
      });

      if (response.error) {
        console.error('Resend email error:', response.error);
        return { success: false, error: response.error };
      }

      return { success: true, data: response.data };
    } catch (error) {
      console.error('Exception occurred during email sending:', error);
      return { success: false, error };
    }
  } else {
    // Elegant local logging fallback when email client credentials are not configured
    console.log('\n=========================================');
    console.log('✉️  [LOCAL MOCK EMAIL DISPATCHED]');
    console.log(`To:      ${to}`);
    console.log(`From:    Vemula Foods <${senderEmail}>`);
    console.log(`Subject: ${subject}`);
    console.log('-----------------------------------------');
    console.log('HTML Body Preview:');
    console.log(html);
    console.log('=========================================\n');
    return { success: true, mock: true };
  }
}
