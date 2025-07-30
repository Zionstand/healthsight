"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	CountrySelect,
	FlagComponent,
	PhoneInput,
} from "@/components/PhoneNumberInput";
import * as RPNInput from "react-phone-number-input";
import { Input } from "@/components/ui/input";
import { registerSchema, RegisterSchemaType } from "@/lib/zodSchemas";
import { useMemo, useState } from "react";
import { CheckIcon, EyeIcon, EyeOffIcon, XIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { districts, lgas, phcs, roles, states } from "@/constants";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export function RegisterForm() {
	const form = useForm<RegisterSchemaType>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			fullName: "",
			username: "",
			phoneNumber: "",
			district: "",
			lga: "",
			phc: "",
			role: "",
			email: "",
			password: "",
		},
	});

	const password = form.watch("password");
	const [isVisible, setIsVisible] = useState<boolean>(false);
	const [isConfirmVisible, setConfirmIsVisible] = useState<boolean>(false);
	const toggleVisibility = () => setIsVisible((prevState) => !prevState);
	const toggleConfirmVisibility = () =>
		setConfirmIsVisible((prevState) => !prevState);

	const checkStrength = (pass: string) => {
		const requirements = [
			{ regex: /.{8,}/, text: "At least 8 characters" },
			{ regex: /[0-9]/, text: "At least 1 number" },
			{ regex: /[a-z]/, text: "At least 1 lowercase letter" },
			{ regex: /[A-Z]/, text: "At least 1 uppercase letter" },
			{
				regex: /[!@#$%^&*(),.?":{}|<>]/,
				text: "At least 1 special character",
			},
		];

		return requirements.map((req) => ({
			met: req.regex.test(pass),
			text: req.text,
		}));
	};

	const strength = checkStrength(password);

	const strengthScore = useMemo(() => {
		return strength.filter((req) => req.met).length;
	}, [strength]);

	const getStrengthText = (score: number) => {
		if (score === 0) return "Enter a password";
		if (score <= 2) return "Weak password";
		if (score === 3) return "Medium password";
		return "Strong password";
	};

	function onSubmit(data: RegisterSchemaType) {
		toast("You submitted the following values", {
			description: (
				<pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
					<code className="text-white">
						{JSON.stringify(data, null, 2)}
					</code>
				</pre>
			),
		});
	}

	return (
		<div className="w-full">
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
				>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<FormField
							control={form.control}
							name="fullName"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Full name</FormLabel>
									<FormControl>
										<Input
											placeholder="Enter your full name"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="username"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Username</FormLabel>
									<FormControl>
										<Input
											placeholder="Enter your username"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input
											type="email"
											placeholder="Enter your email"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="phoneNumber"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Phone number</FormLabel>
									<FormControl>
										<RPNInput.default
											className="flex rounded-md shadow-xs"
											international
											flagComponent={FlagComponent}
											countrySelectComponent={
												CountrySelect
											}
											inputComponent={PhoneInput}
											placeholder="Enter your phone number"
											value={field.value}
											onChange={(value) =>
												field.onChange(value)
											}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="district"
							render={({ field }) => (
								<FormItem>
									<FormLabel>District</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Select your district" />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											{districts.map(({ id, name }) => (
												<SelectItem value={id} key={id}>
													{name}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="lga"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Local government area</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Select your LGA" />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											{lgas.map(({ id, name }) => (
												<SelectItem
													value={`${id}`}
													key={id}
												>
													{name}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="phc"
							render={({ field }) => (
								<FormItem>
									<FormLabel>
										Primary Health Care (PHC)
									</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Select your PHC" />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											{phcs.map(({ id, name }) => (
												<SelectItem
													value={`${id}`}
													key={id}
												>
													{name}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="role"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Role</FormLabel>
									<Select
										onValueChange={field.onChange}
										defaultValue={field.value}
									>
										<FormControl>
											<SelectTrigger>
												<SelectValue placeholder="Select your PHC" />
											</SelectTrigger>
										</FormControl>
										<SelectContent>
											{roles.map(({ id, name }) => (
												<SelectItem
													value={name}
													key={id}
												>
													{name}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="password"
							render={({ field }) => (
								<FormItem>
									<FormLabel htmlFor="password">
										Password
									</FormLabel>
									<FormControl>
										<div className="relative">
											<Input
												id="password"
												className="pe-9"
												placeholder="Password"
												type={
													isVisible
														? "text"
														: "password"
												}
												{...field}
											/>
											<Button
												className="absolute top-[50%] translate-y-[-50%] end-1 text-muted-foreground/80"
												variant={"ghost"}
												size="icon"
												type="button"
												onClick={toggleVisibility}
												aria-label={
													isVisible
														? "Hide password"
														: "Show password"
												}
												aria-pressed={isVisible}
												aria-controls="password"
											>
												{isVisible ? (
													<EyeOffIcon
														className="size-4"
														aria-hidden="true"
													/>
												) : (
													<EyeIcon
														className="size-4"
														aria-hidden="true"
													/>
												)}
											</Button>
										</div>
									</FormControl>
									<FormMessage />
									<div
										className={cn(
											password.length !== 0
												? "block mt-2 space-y-3"
												: "hidden"
										)}
									>
										<Progress
											value={(strengthScore / 5) * 100}
											className={cn("h-1")}
										/>
										{/* Password strength description */}
										<p className="text-foreground mb-2 text-sm font-medium">
											{getStrengthText(strengthScore)}.
											Must contain:
										</p>

										{/* Password requirements list */}
										<ul
											className="space-y-1.5"
											aria-label="Password requirements"
										>
											{strength.map((req, index) => (
												<li
													key={index}
													className="flex items-center gap-2"
												>
													{req.met ? (
														<CheckIcon
															size={16}
															className="text-emerald-500"
															aria-hidden="true"
														/>
													) : (
														<XIcon
															size={16}
															className="text-muted-foreground/80"
															aria-hidden="true"
														/>
													)}
													<span
														className={`text-xs ${
															req.met
																? "text-emerald-600"
																: "text-muted-foreground"
														}`}
													>
														{req.text}
														<span className="sr-only">
															{req.met
																? " - Requirement met"
																: " - Requirement not met"}
														</span>
													</span>
												</li>
											))}
										</ul>
									</div>
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="confirmPassword"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Confirm password</FormLabel>
									<FormControl>
										<div className="relative">
											<Input
												type={
													isConfirmVisible
														? "text"
														: "password"
												}
												placeholder="Enter your password"
												{...field}
											/>
											<Button
												className="absolute top-[50%] translate-y-[-50%] end-1 text-muted-foreground/80"
												variant={"ghost"}
												size="icon"
												type="button"
												onClick={
													toggleConfirmVisibility
												}
												aria-label={
													isVisible
														? "Hide password"
														: "Show password"
												}
												aria-pressed={isConfirmVisible}
												aria-controls="password"
											>
												{isVisible ? (
													<EyeOffIcon
														className="size-4"
														aria-hidden="true"
													/>
												) : (
													<EyeIcon
														className="size-4"
														aria-hidden="true"
													/>
												)}
											</Button>
										</div>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
					<Button className="w-full" type="submit">
						Register
					</Button>
				</form>
			</Form>
		</div>
	);
}
