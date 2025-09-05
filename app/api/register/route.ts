import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Handle CORS for production
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const teamDataString = formData.get('teamData') as string
    const screenshot = formData.get('screenshot') as File

    if (!teamDataString || !screenshot) {
      return NextResponse.json(
        { message: 'Missing required data or screenshot' },
        { 
          status: 400,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          }
        }
      )
    }

    const teamData = JSON.parse(teamDataString)
    const {
      teamName,
      teamLeaderName,
      teamLeaderRollNumber,
      teamLeaderWhatsApp,
      teamLeaderUPI,
      batch,
      members,
    } = teamData

    // Validate required fields
    if (!teamName || !teamLeaderName || !teamLeaderRollNumber || !teamLeaderWhatsApp || !teamLeaderUPI || !batch) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { 
          status: 400,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          }
        }
      )
    }

    if (!members || members.length < 4) {
      return NextResponse.json(
        { message: 'At least 4 team members are required' },
        { 
          status: 400,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          }
        }
      )
    }

    // Convert screenshot to base64 for email attachment
    const screenshotBuffer = await screenshot.arrayBuffer()
    const screenshotBase64 = Buffer.from(screenshotBuffer).toString('base64')

    // Create email transporter
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'dealincodes@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password', // You'll need to set this in your environment variables
      },
    })

    // Prepare email content
    const emailHtml = `
      <h2>New Team Registration - BMCS CHALLENGER SERIES 2025</h2>
      <h3>Team Information</h3>
      <ul>
        <li><strong>Team Name:</strong> ${teamName}</li>
        <li><strong>Team Leader:</strong> ${teamLeaderName}</li>
        <li><strong>Roll Number:</strong> ${teamLeaderRollNumber}</li>
        <li><strong>WhatsApp:</strong> ${teamLeaderWhatsApp}</li>
        <li><strong>UPI ID:</strong> ${teamLeaderUPI}</li>
        <li><strong>Batch:</strong> ${batch}</li>
        <li><strong>Registration Fee:</strong> ₹500</li>
      </ul>
      
      <h3>Team Members</h3>
      <table border="1" style="border-collapse: collapse; width: 100%;">
        <tr>
          <th>Member #</th>
          <th>Name</th>
          <th>ID Number</th>
          <th>ID Name</th>
          <th>Roll Number</th>
          <th>Batch Year</th>
        </tr>
        ${members.map((member: any, index: number) => `
          <tr>
            <td>${index + 1}</td>
            <td>${member.name || 'N/A'}</td>
            <td>${member.idNumber || 'N/A'}</td>
            <td>${member.idName || 'N/A'}</td>
            <td>${member.rollNumber || 'N/A'}</td>
            <td>${member.batchYear || 'N/A'}</td>
          </tr>
        `).join('')}
      </table>
      
      <p><strong>Registration Time:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
      <p>Payment screenshot is attached to this email.</p>
    `

    // Send email with attachment
    const mailOptions = {
      from: process.env.EMAIL_USER || 'dealincodes@gmail.com',
      to: 'dealincodes@gmail.com',
      subject: `New Team Registration - ${teamName} - BMCS 2025`,
      html: emailHtml,
      attachments: [
        {
          filename: `payment_screenshot_${teamName.replace(/\s+/g, '_')}.jpg`,
          content: screenshotBase64,
          encoding: 'base64',
        },
      ],
    }

    await transporter.sendMail(mailOptions)

    // Also send data to Google Sheets (optional, for backup)
    const registrationData = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      teamName,
      teamLeaderName,
      teamLeaderRollNumber,
      teamLeaderWhatsApp,
      teamLeaderUPI,
      batch,
      paymentStatus: 'Screenshot Uploaded',
      registrationFee: 500,
      members: members.map((member: any, index: number) => ({
        memberNumber: index + 1,
        name: member.name || '',
        idNumber: member.idNumber || '',
        idName: member.idName || '',
        rollNumber: member.rollNumber || '',
        batchYear: member.batchYear || '',
      }))
    }

    // Send to Google Sheets (optional)
    try {
      const googleScriptUrl = 'https://script.google.com/macros/s/AKfycbwWB2f5T3mO2XEn5Ng_8RJuNX8pu7kFfs6dbqKPYf3-XCjz4Vqabeww9uIMx0Lw6kEw/exec'
      
      await fetch(googleScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData),
      })
    } catch (googleError) {
      console.log('Google Sheets upload failed, but email was sent:', googleError)
    }

    return NextResponse.json(
      { message: 'Registration submitted successfully. Payment screenshot sent to organizers.' },
      { 
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        }
      }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { message: 'Failed to submit registration. Please try again.' },
      { 
        status: 500,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        }
      }
    )
  }
}