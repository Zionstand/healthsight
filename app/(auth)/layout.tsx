import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
	return (
		<div className="flex items-center justify-center min-h-screen bg-[#F0F2F5] py-10">
			{children}
		</div>
	);
};

export default layout;
