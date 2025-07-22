"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DateSelector } from "@/components/ui/DateSelector";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	createNewAssessmentSchema,
	CreateNewAssessmentSchemaType,
} from "@/lib/zodSchemas";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { quarters, years } from "@/constants";
import { Textarea } from "@/components/ui/textarea";

export const CreateNewAssessment = () => {
	const year = new Date().getFullYear();

	const form = useForm<CreateNewAssessmentSchemaType>({
		resolver: zodResolver(createNewAssessmentSchema),
		defaultValues: {
			description: "",
			name: "",
			quarter: "",
			startDate: "",
			endDate: "",
		},
	});
	function onSubmit(data: CreateNewAssessmentSchemaType) {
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
		<Card className="mt-4 gap-0">
			<CardHeader>
				<CardTitle className="text-lg">
					<PlusCircle className="inline-block mr-2" />
					Create new assessment period
				</CardTitle>
			</CardHeader>
			<CardContent className="mt-4 border-t pt-6">
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="space-y-6"
					>
						<FormField
							control={form.control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Period name</FormLabel>
									<FormControl>
										<Input
											placeholder="e.g Q1 2024 general assessment"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<FormField
								control={form.control}
								name="quarter"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Quarter</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder="Select quarter" />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{quarters.map(
													({ id, name }) => (
														<SelectItem
															value={id}
															key={id}
														>
															{name}
														</SelectItem>
													)
												)}
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="year"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Year</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={years[0]}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder="Select year" />
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												{years.map((year) => (
													<SelectItem
														value={year}
														key={year}
													>
														{year}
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
								name="startDate"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Start date</FormLabel>
										<FormControl>
											<DateSelector field={field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="endDate"
								render={({ field }) => (
									<FormItem>
										<FormLabel>End date</FormLabel>
										<FormControl>
											<DateSelector field={field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<FormField
							control={form.control}
							name="description"
							render={({ field }) => (
								<FormItem>
									<FormLabel>
										Description (optional)
									</FormLabel>
									<FormControl>
										<Textarea
											placeholder="Additional notes about this assessment period..."
											className="resize-none"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Button type="submit">Create assessment</Button>
					</form>
				</Form>
			</CardContent>
		</Card>
	);
};
