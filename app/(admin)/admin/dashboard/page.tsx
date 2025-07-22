import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionCards } from "../../_components/sidebar/section-cards";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "../../_components/sidebar/site-header";

export default function Page() {
	return (
		<div>
			<SiteHeader />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<SectionCards />
				<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-2">
					<div>
						<Card className="gap-0 pt-4 pb-0 overflow-hidden">
							<CardHeader className="pb-2">
								<CardTitle className="text-lg">
									Recent users
								</CardTitle>
							</CardHeader>
							<CardContent className="border-t p-0">
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<div>
										<h5 className="text-base font-medium">
											The Tom Media
										</h5>
										<p className="text-muted-foreground text-sm">
											Director
										</p>
									</div>
									<Badge>New</Badge>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<div>
										<h5 className="text-base font-medium">
											The Tom Media
										</h5>
										<p className="text-muted-foreground text-sm">
											Director
										</p>
									</div>
									<Badge>New</Badge>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<div>
										<h5 className="text-base font-medium">
											The Tom Media
										</h5>
										<p className="text-muted-foreground text-sm">
											Director
										</p>
									</div>
									<Badge>New</Badge>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<div>
										<h5 className="text-base font-medium">
											The Tom Media
										</h5>
										<p className="text-muted-foreground text-sm">
											Director
										</p>
									</div>
									<Badge>New</Badge>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<div>
										<h5 className="text-base font-medium">
											The Tom Media
										</h5>
										<p className="text-muted-foreground text-sm">
											Director
										</p>
									</div>
									<Badge>New</Badge>
								</div>
							</CardContent>
						</Card>
					</div>
					<div>
						<Card className="gap-0 pt-4 pb-0 overflow-hidden">
							<CardHeader className="pb-2">
								<CardTitle className="text-lg">
									Recent PHCs
								</CardTitle>
							</CardHeader>
							<CardContent className="border-t p-0">
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<h5 className="text-base font-medium">
										Sango PHC
									</h5>

									<p className="text-muted-foreground text-sm">
										6 months ago
									</p>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<h5 className="text-base font-medium">
										Sango PHC
									</h5>

									<p className="text-muted-foreground text-sm">
										6 months ago
									</p>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<h5 className="text-base font-medium">
										Sango PHC
									</h5>

									<p className="text-muted-foreground text-sm">
										6 months ago
									</p>
								</div>
								<div className="flex items-center justify-between gap-2 py-4 px-6 hover:bg-accent">
									<h5 className="text-base font-medium">
										Sango PHC
									</h5>

									<p className="text-muted-foreground text-sm">
										6 months ago
									</p>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</div>
		</div>
	);
}
