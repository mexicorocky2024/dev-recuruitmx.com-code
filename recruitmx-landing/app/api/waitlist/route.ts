import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, notes } = await req.json();
    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email requerido' }, { status: 400 });
    }
    const createdAt = new Date().toISOString();
    const tasks: Promise<any>[] = [];

    // SendGrid email (optional)
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const SENDGRID_FROM = process.env.SENDGRID_FROM || 'noreply@yourdomain.com';
    const SENDGRID_TO = process.env.SENDGRID_TO || SENDGRID_FROM;

    if (SENDGRID_API_KEY && SENDGRID_FROM) {
      const payload = {
        personalizations: [{ to: [{ email: SENDGRID_TO }] }],
        from: { email: SENDGRID_FROM },
        subject: "Nuevo registro en la lista de espera — RecruitMX",
        content: [
          {
            type: "text/plain",
            value: `Email: ${email}\nNotas: ${notes || ''}\nFecha: ${createdAt}`,
          },
        ],
      };
      tasks.push(fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${SENDGRID_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }));
    }

    // Airtable (optional)
    const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
    const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
    const AIRTABLE_TABLE_NAME = process.env.AIRTABLE_TABLE_NAME || "Waitlist";
    if (AIRTABLE_API_KEY && AIRTABLE_BASE_ID) {
      tasks.push(fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE_NAME)}`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${AIRTABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          records: [{
            fields: { email, notes: notes || '', created_at: createdAt }
          }]
        }),
      }));
    }

    await Promise.all(tasks);
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: 'Error procesando la solicitud' }, { status: 500 });
  }
}
