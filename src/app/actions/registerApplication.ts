"use server";

import pool from "@/lib/db";

export async function submitApplication(formData: FormData) {
    const firstName = formData.get("first_name") as string;
    const lastName = formData.get("last_name") as string;
    const email = formData.get("email") as string;
    const githubUsername = formData.get("github_username") as string;

    if (!firstName || !lastName || !email || !githubUsername) {
        return { success: false, error: "All fields are required." };
    }

    try {
        const [result] = await pool.execute(
            `INSERT INTO applications (first_name, last_name, email, github_username, status) 
       VALUES (?, ?, ?, ?, 'pending')`,
            [firstName, lastName, email, githubUsername]
        );

        return { success: true };
    } catch (error: any) {
        console.error("Error inserting application:", error);
        if (error.code === 'ER_DUP_ENTRY') {
            return { success: false, error: "An application with this email already exists." };
        }
        return { success: false, error: "Failed to submit application. Please try again later." };
    }
}
