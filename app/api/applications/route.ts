import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Extract form fields
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const position = formData.get("position") as string;
    const portfolio_url = formData.get("portfolio_url") as string || null;
    const cover_letter = formData.get("cover_letter") as string;
    const resume = formData.get("resume") as File;

    // Validate required fields
    if (!name || !email || !phone || !position || !cover_letter || !resume) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    // Validate resume
    if (!resume.type.includes("pdf")) {
      return NextResponse.json(
        { error: "Resume must be a PDF file" },
        { status: 400 }
      );
    }

    if (resume.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Resume file size must be less than 5MB" },
        { status: 400 }
      );
    }

    // Upload resume to Supabase Storage
    const fileExt = "pdf";
    const fileName = `${Date.now()}-${name.replace(/\s+/g, "-").toLowerCase()}.${fileExt}`;
    const resumeBuffer = await resume.arrayBuffer();

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(fileName, resumeBuffer, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      console.error("Resume upload error:", uploadError);
      return NextResponse.json(
        { error: "Failed to upload resume. Please try again." },
        { status: 500 }
      );
    }

    // Get public URL for the resume
    const { data: urlData } = supabase.storage
      .from("resumes")
      .getPublicUrl(fileName);

    const resume_url = urlData.publicUrl;

    // Insert application into database
    const { data: applicationData, error: dbError } = await supabase
      .from("applications")
      .insert([
        {
          name,
          email,
          phone,
          position,
          portfolio_url,
          cover_letter,
          resume_url,
          status: "new",
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return NextResponse.json(
        { error: "Failed to save application. Please try again." },
        { status: 500 }
      );
    }

    // Send email notification
    try {
      await resend.emails.send({
        from: process.env.EMAIL_FROM || "applications@rizeeweb.com",
        to: process.env.EMAIL_TO || "abiaadesh29@gmail.com",
        subject: `New Application: ${position} - ${name}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #000; border-bottom: 2px solid #000; padding-bottom: 10px;">
              New Job Application Received
            </h2>
            
            <div style="background: #f5f5f5; padding: 20px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #000;">Applicant Details</h3>
              <p><strong>Position:</strong> ${position}</p>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Phone:</strong> ${phone}</p>
              ${portfolio_url ? `<p><strong>Portfolio:</strong> <a href="${portfolio_url}">${portfolio_url}</a></p>` : ""}
            </div>

            <div style="margin: 20px 0;">
              <h3 style="color: #000;">Cover Letter</h3>
              <p style="white-space: pre-wrap; background: #fff; padding: 15px; border-left: 3px solid #000;">
                ${cover_letter}
              </p>
            </div>

            <div style="margin: 20px 0;">
              <h3 style="color: #000;">Resume</h3>
              <a href="${resume_url}" 
                 style="display: inline-block; background: #000; color: #fff; padding: 12px 24px; text-decoration: none; font-weight: 600;">
                📄 Download Resume (PDF)
              </a>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
              <p>View all applications in your <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://rizeeweb.com'}/admin/applications">admin dashboard</a></p>
              <p>Application ID: ${applicationData.id}</p>
              <p>Submitted: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Email error:", emailError);
      // Don't fail the request if email fails - application is still saved
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
      applicationId: applicationData.id,
    });
  } catch (error) {
    console.error("Application submission error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

// GET endpoint for admin dashboard
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const position = searchParams.get("position");
    const status = searchParams.get("status");

    let query = supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (position && position !== "all") {
      query = query.eq("position", position);
    }

    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Fetch error:", error);
      return NextResponse.json(
        { error: "Failed to fetch applications" },
        { status: 500 }
      );
    }

    return NextResponse.json({ applications: data });
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}

// PATCH endpoint to update application status
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Application ID and status are required" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Update error:", error);
      return NextResponse.json(
        { error: "Failed to update application status" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, application: data });
  } catch (error) {
    console.error("PATCH error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
