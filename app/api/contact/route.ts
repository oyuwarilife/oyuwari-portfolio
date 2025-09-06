import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message, consent } = body

    // Validate required fields
    if (!name || !email || !subject || !message || !consent) {
      return NextResponse.json({ error: "必須項目が入力されていません" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "メールアドレスの形式が正しくありません" }, { status: 400 })
    }

    // Here you would typically send the email using a service like:
    // - Resend
    // - SendGrid
    // - Nodemailer
    // - etc.

    // For now, we'll just log the form data
    console.log("Contact form submission:", {
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
    })

    // Simulate email sending
    const emailContent = `
新しいお問い合わせがありました。

お名前: ${name}
メールアドレス: ${email}
件名: ${subject}

お問い合わせ内容:
${message}

送信日時: ${new Date().toLocaleString("ja-JP")}
    `

    // In a real implementation, you would send this email to siteData.contact.recipientEmail

    return NextResponse.json(
      { message: "お問い合わせを受け付けました。24時間以内にご返信いたします。" },
      { status: 200 },
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "サーバーエラーが発生しました。しばらく時間をおいて再度お試しください。" },
      { status: 500 },
    )
  }
}
