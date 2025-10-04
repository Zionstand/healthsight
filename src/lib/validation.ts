import { quarters } from "@/constants";
import { z } from "zod";

export const loginSchema = z.object({
	identity: z
		.string()
		.min(2, { message: "Identity must be at least 2 characters" })
		.max(32, { message: "Identity must be at most 32 characters" }),
	password: z
		.string()
		.min(2, { message: "Password must be at least 2 characters." }),
});

export const registerSchema = z
	.object({
		fullName: z
			.string()
			.min(2, { message: "Full name must be at least 2 characters" })
			.max(100, { message: "Full name must be at most 100 characters" }),
		username: z
			.string()
			.min(2, { message: "Username must be at least 2 characters" })
			.max(100, { message: "Username must be at most 100 characters" }),
		email: z.string().email().min(2, {
			message: "Email must be at least 2 characters.",
		}),
		phoneNumber: z
			.string()
			.regex(/^(\+?\d{10,15})$/, {
				message: "Enter a valid phone number.",
			})
			.optional(),
		district: z.string().min(2, { message: "District must be selected" }),
		lga: z
			.string()
			.min(2, { message: "Local government area must be selected" }),
		phc: z
			.string()
			.min(2, { message: "Primary health care must be selected" }),
		role: z.string().min(2, { message: "Role must be selected" }),
		password: z
			.string()
			.min(2, { message: "Password must be at least 2 characters." }),
		confirmPassword: z.string().min(2, { message: "Enter your password" }),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"], // 👈 attach the error to confirmPassword
	});

export const forgotPasswordSchema = z.object({
	email: z.string().email().min(2, {
		message: "Email must be at least 2 characters.",
	}),
});

export const createUserSchema = z
	.object({
		fullName: z
			.string()
			.min(2, { message: "Full name must be at least 2 characters" })
			.max(100, { message: "Full name must be at most 100 characters" }),
		username: z
			.string()
			.min(2, { message: "Username must be at least 2 characters" })
			.max(100, { message: "Username must be at most 100 characters" }),
		email: z.string().email().min(2, {
			message: "Email must be at least 2 characters.",
		}),
		phoneNumber: z.string().regex(/^(\+?\d{10,15})$/, {
			message: "Enter a valid phone number.",
		}),
		role: z.string().min(2, { message: "Role must be selected" }),
		password: z
			.string()
			.min(2, { message: "Password must be at least 2 characters." }),
		confirmPassword: z.string().min(2, { message: "Enter your password" }),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"], // 👈 attach the error to confirmPassword
	});

export const createNewAssessmentSchema = z.object({
	name: z.string().min(2, {
		message: "Period name must be at least 2 characters.",
	}),
	quarter: z.string().min(2, {
		message: "Quarter must be selected.",
	}),
	year: z.string().min(2, {
		message: "Year must be selected.",
	}),
	startDate: z.string().min(2, {
		message: "Start date must be selected.",
	}),
	endDate: z.string().min(2, {
		message: "End date must be selected.",
	}),
	description: z.string().optional(),
});

export const assessmentSelectionSchema = z.object({
	district: z.string().min(2, {
		message: "District must be selected.",
	}),
	lga: z.string().min(2, {
		message: "LGA must be selected.",
	}),
	phc: z.string().min(2, {
		message: "PHC must be selected.",
	}),
	reportingQuarter: z.string().min(2, {
		message: "Quarter must be selected.",
	}),
	reportingYear: z.string().min(2, {
		message: "Year must be selected.",
	}),
	assessmentConductDate: z.string().min(2, {
		message: "Start date must be selected.",
	}),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
export type RegisterSchemaType = z.infer<typeof registerSchema>;
export type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>;
export type CreateUserSchemaType = z.infer<typeof createUserSchema>;
export type CreateNewAssessmentSchemaType = z.infer<
	typeof createNewAssessmentSchema
>;
export type AssessmentSelectionSchemaType = z.infer<
	typeof assessmentSelectionSchema
>;
