import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateUserForm } from "./_components/CreateUserForm";
import { IconUsersPlus } from "@tabler/icons-react";
import { SiteHeader } from "@/app/(admin)/_components/sidebar/site-header";

const page = () => {
	return (
		<div>
			<SiteHeader title={"Add new user"} icon={IconUsersPlus} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<Card className="w-full py-8 pb-10 mt-4">
					<CardContent className="flex flex-col items-center justify-center w-full">
						<CreateUserForm />
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default page;
