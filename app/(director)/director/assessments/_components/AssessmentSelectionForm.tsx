"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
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
	assessmentSelectionSchema,
	AssessmentSelectionSchemaType,
} from "@/lib/zodSchemas";
import { DateSelector } from "@/components/ui/DateSelector";
import { districts, lgas, phcs, quarters, years } from "@/constants";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export const AssessmentSelectionForm = () => {
	const form = useForm<AssessmentSelectionSchemaType>({
		resolver: zodResolver(assessmentSelectionSchema),
		defaultValues: {
			district: "",
			lga: "",
			phc: "",
			reportingQuarter: "",
			reportingYear: "",
			assessmentConductDate: "",
		},
	});
	function onSubmit(data: AssessmentSelectionSchemaType) {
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
		<div className="mt-8">
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
				>
					<Card className="gap-0">
						<CardHeader className="pb-4">
							<CardTitle>
								<MapPin className="inline-block mr-2" />
								Location selection
							</CardTitle>
						</CardHeader>
						<CardContent className="border-t pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
												{districts.map(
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
								name="lga"
								render={({ field }) => (
									<FormItem>
										<FormLabel>
											Local government area
										</FormLabel>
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
									<FormItem className="col-span-1 md:col-span-2 lg:col-span-1">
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
						</CardContent>
					</Card>
					<Card className="gap-0">
						<CardHeader className="pb-4">
							<CardTitle>
								<Calendar className="inline-block mr-2" />
								Assessment period & date
							</CardTitle>
						</CardHeader>
						<CardContent className="border-t pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							<FormField
								control={form.control}
								name="reportingQuarter"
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
											<FormDescription>
												Which quarter this assessment
												covers
											</FormDescription>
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
								name="reportingYear"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Reporting Year</FormLabel>
										<Select
											onValueChange={field.onChange}
											defaultValue={years[0]}
										>
											<FormControl>
												<SelectTrigger>
													<SelectValue placeholder="Select year" />
												</SelectTrigger>
											</FormControl>
											<FormDescription>
												Which year this assessment
												covers
											</FormDescription>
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
								name="assessmentConductDate"
								render={({ field }) => (
									<FormItem className="col-span-1 md:col-span-2 lg:col-span-1">
										<FormLabel>
											Assessment conduct date
										</FormLabel>
										<FormControl>
											<DateSelector field={field} />
										</FormControl>
										<FormDescription>
											When you're conducting this
											assessment
										</FormDescription>
										<FormMessage />
									</FormItem>
								)}
							/>
						</CardContent>
					</Card>
					<Button type="submit" className="w-full">
						Continue to assessment
					</Button>
				</form>
			</Form>
		</div>
	);
};
