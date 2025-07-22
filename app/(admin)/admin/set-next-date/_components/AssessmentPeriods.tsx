import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { List, Play, RefreshCw, SquareActivity } from "lucide-react";
import React from "react";

export const AssessmentPeriods = () => {
	return (
		<Card className="mt-4 gap-0">
			<CardHeader className="flex items-center justify-between gap-4">
				<CardTitle className="text-lg">
					<List className="inline-block mr-2" />
					Assessment periods
				</CardTitle>
				<Button variant={"outline"}>
					<RefreshCw />
					Refresh
				</Button>
			</CardHeader>
			<CardContent className="mt-4 border-t pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
				<Card>
					<CardHeader className="flex items-center justify-between gap-2">
						<CardTitle>Q3 General Assessment</CardTitle>
						<Badge variant={"secondary"}>Inactive</Badge>
					</CardHeader>
					<CardContent>
						<div className="text-base text-muted-foreground space-y-1.5">
							<p>Q3 2025</p>
							<div className="flex items-center justify-between gap-4">
								<p>
									Start:{" "}
									<span className="text-muted-foreground">
										6/05/2025
									</span>
								</p>
								<p>
									End:{" "}
									<span className="text-muted-foreground">
										6/05/2025
									</span>
								</p>
							</div>
						</div>
						<div className="flex items-center justify-between gap-4 mt-6">
							<p className="text-sm font-medium">
								<SquareActivity className="inline-block mr-2" />
								0 assessments
							</p>
							<Button variant={"success"}>
								<Play />
								Activate
							</Button>
						</div>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex items-center justify-between gap-2">
						<CardTitle>Q3 General Assessment</CardTitle>
						<Badge variant={"secondary"}>Active</Badge>
					</CardHeader>
					<CardContent>
						<div className="text-base text-muted-foreground space-y-1.5">
							<p>Q3 2025</p>
							<div className="flex items-center justify-between gap-4">
								<p>
									Start:{" "}
									<span className="text-muted-foreground">
										6/05/2025
									</span>
								</p>
								<p>
									End:{" "}
									<span className="text-muted-foreground">
										6/05/2025
									</span>
								</p>
							</div>
						</div>
						<div className="flex items-center justify-between gap-4 mt-6">
							<p className="text-sm font-medium">
								<SquareActivity className="inline-block mr-2" />
								0 assessments
							</p>
							<Button variant={"success"}>
								<Play />
								Activate
							</Button>
						</div>
					</CardContent>
				</Card>
			</CardContent>
		</Card>
	);
};
