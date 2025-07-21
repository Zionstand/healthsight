import Image from "next/image";
import Link from "next/link";
import React from "react";

export const Logo = () => {
	return (
		<Link href="/">
			<Image
				src={"/assets/images/healthsight-logo.jpeg"}
				alt="Healthsight logo"
				width={1000}
				height={1000}
				className="size-[200px] object-cover"
			/>
		</Link>
	);
};
