import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const { email, message } = await req.json()

    const data = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "latifasyabaniysf@gmail.com",
      subject: "New Message from Portfolio Website",
      html: `
        <div>
          <h2>New Contact Message</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        </div>
      `,
    })

    return Response.json({ success: true, data })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
