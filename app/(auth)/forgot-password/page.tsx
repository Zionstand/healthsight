import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ForgotPasswordForm } from "./_components/ForgotPasswordForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const page = () => {
	return (
		<div className="w-full flex items-center justify-center">
			<Card className="max-w-md w-full py-8 pb-10">
				<CardContent className="flex flex-col items-center justify-center w-full">
					<Image
						src={"/assets/images/healthsight-logo.jpeg"}
						alt="Healthsight logo"
						width={1000}
						height={1000}
						className="size-[200px] object-cover"
					/>
					<p className="text-muted-foreground text-base text-center my-10">
						Forgot your password? No problem. Just let us know your
						email address and we will email you a password reset
						link that will allow you to choose a new one.
					</p>
					<ForgotPasswordForm />
					<div className="text-sm text-center mt-6 space-y-2.5">
						<p>
							Remember your password?{" "}
							<Link
								href={"/"}
								className="text-primary hover:underline"
							>
								Login
							</Link>
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

export default page;
