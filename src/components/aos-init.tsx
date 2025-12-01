"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const AOSInit = () => {
	useEffect(() => {
		setTimeout(() => {
			AOS.init({
				once: true,
				duration: 800,
				easing: "ease-out-cubic",
			});
		}, 100);
	}, []);

	return null;
};
