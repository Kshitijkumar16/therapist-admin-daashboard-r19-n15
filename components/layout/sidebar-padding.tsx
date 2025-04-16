"use client";

import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { motion } from "framer-motion";

const SidebarPadding = () => {
	const { collapse, toggleCollapse } = useCollapseSidebar();

	return (
		<motion.div
			initial={{ width: 360, paddingLeft: 20 }}
			animate={{ width: collapse === false ? 360 :116, paddingLeft: 20 }}
			transition={{ duration: 0.3, ease: "easeInOut" }}
			className=''
		></motion.div>
	);
};

export default SidebarPadding;
