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
import { Input } from "@/components/ui/input";
import { loginSchema, LoginSchemaType } from "@/lib/zodSchemas";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function LoginForm() {
	const form = useForm<LoginSchemaType>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			identity: "",
			password: "",
		},
	});

	const [isVisible, setIsVisible] = useState<boolean>(false);
	const toggleVisibility = () => setIsVisible((prevState) => !prevState);

	function onSubmit(data: LoginSchemaType) {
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
					<FormField
						control={form.control}
						name="identity"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email, Username or Phone</FormLabel>
								<FormControl>
									<Input
										placeholder="Enter your email, username or phone"
										{...field}
									/>
								</FormControl>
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
											placeholder="Enter your password"
											type={
												isVisible ? "text" : "password"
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
							</FormItem>
						)}
					/>
					<div className="flex items-center gap-3">
						<Checkbox id="remember" />
						<Label className="font-medium" htmlFor="remember">
							Remember me
						</Label>
					</div>
					<Button className="w-full" type="submit">
						Login
					</Button>
				</form>
			</Form>
		</div>
	);
}
