// lib/sms.ts
export async function sendOTP(mobile: string, code: string): Promise<boolean> {
  const apiKey = process.env.SMS_IR_API_KEY;
  const templateId = process.env.SMS_IR_TEMPLATE_ID;

  if (!apiKey || !templateId) {
    console.error("SMS.ir credentials are missing in environment variables.");
    return false;
  }

  try {
    const response = await fetch('https://api.sms.ir/v1/send/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/plain',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({
        mobile: mobile,
        templateId: Number(templateId),
        parameters: [
          {
            name: "CODE", // این نام باید دقیقاً با متغیر تعریف شده در قالب پیامک شما در SMS.ir برابر باشد
            value: code
          }
        ]
      })
    });

    const data = await response.json();
    return data.status === 1; // وضعیت ۱ در SMS.ir به معنای موفقیت‌آمیز بودن است
  } catch (error) {
    console.error("Error sending SMS:", error);
    return false;
  }
}
