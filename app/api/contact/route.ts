import { Resend } from "resend"

export async function POST(req: Request) {
  const f = await req.formData()
  const get = (k: string) => String(f.get(k) ?? "").trim().slice(0, 5000)
  if (get("website")) return Response.json({ ok: true }) // spam robots fill this hidden box

  const name = get("name").replace(/\s+/g, " ")
  const email = get("email")
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false }, { status: 400 })
  if (!process.env.RESEND_API_KEY) return Response.json({ ok: false }, { status: 500 })

  const photos = f.getAll("photos").filter((p): p is File => p instanceof File && p.size > 0).slice(0, 5)
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "007 Webman Website <onboarding@resend.dev>",
    to: "buzzwebdesign1@gmail.com",
    replyTo: email,
    subject: `New website inquiry from ${name}`,
    text: `Name: ${name}\nPhone: ${get("phone")}\nEmail: ${email}\nType of business: ${get("business")}\n\nNotes:\n${get("notes")}`,
    attachments: await Promise.all(photos.map(async (p) => ({ filename: p.name, content: Buffer.from(await p.arrayBuffer()) }))),
  })
  return Response.json({ ok: !error }, { status: error ? 500 : 200 })
}
