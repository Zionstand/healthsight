import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { RegisterForm } from "./_components/RegisterForm";
import Link from "next/link";

const page = () => {
	return (
		<div className="w-full flex items-center justify-center">
			<Card className="max-w-4xl w-full py-8 pb-10">
				<CardContent className="flex flex-col items-center justify-center w-full">
					<Image
						src={"/assets/images/healthsight-logo.jpeg"}
						alt="Healthsight logo"
						width={1000}
						height={1000}
						className="size-[200px] object-cover"
					/>
					<RegisterForm />
					<div className="text-sm text-center mt-6 space-y-2.5">
						<p>
							Already have an account?{" "}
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
