"use server";

import { z } from "zod";
import prisma from "@/lib/prisma";

const noHtmlRegex = /^[^<>]+$/;

const schema = z.object({
  firstName: z.string().min(1, "First name is required").max(50, "First name is too long").regex(noHtmlRegex, "Invalid characters in first name"),
  lastName: z.string().min(1, "Last name is required").max(50, "Last name is too long").regex(noHtmlRegex, "Invalid characters in last name"),
  email: z.string().email("Invalid email address").max(100, "Email is too long"),
  phone: z.string().min(1, "Phone number is required").max(20, "Phone number is too long").regex(/^[0-9+\s\-()]+$/, "Invalid phone format"),
  projectTitle: z.string().min(1, "Project title is required").max(100, "Project title is too long").regex(noHtmlRegex, "Invalid characters in title"),
  projectDescription: z.string().min(10, "Description must be at least 10 characters").max(2000, "Description is too long").regex(noHtmlRegex, "HTML tags are not allowed in the description"),
  selectedService: z.string().min(1, "Service is required"),
});

export async function submitInquiry(prevState: any, formData: FormData) {
  try {
    const rawData = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      projectTitle: formData.get("projectTitle"),
      projectDescription: formData.get("projectDescription"),
      selectedService: formData.get("selectedService"),
    };

    const validatedData = schema.parse(rawData);

    await prisma.projectInquiry.create({
      data: validatedData,
    });

    return { success: true, message: "Your inquiry has been submitted successfully! Our team will review your project and get in touch with you shortly." };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: error.flatten().fieldErrors, message: "Please check your inputs." };
    }
    console.error("Submission error:", error);
    return { success: false, message: "An error occurred while submitting your inquiry. Please try again." };
  }
}
