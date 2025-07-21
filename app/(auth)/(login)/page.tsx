import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { LoginForm } from "./_components/LoginForm";
import Link from "next/link";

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
					<LoginForm />
					<div className="text-sm text-center mt-6 space-y-2.5">
						<p>
							<Link
								href="/forgot-password"
								className="text-primary hover:underline"
							>
								Forgot your password?
							</Link>
						</p>
						<p>
							Don't have an account?{" "}
							<Link
								href={"/register"}
								className="text-primary hover:underline"
							>
								Register
							</Link>
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

export default page;
