import { useEffect } from "react";

interface AlertProps {
	message: string;
	type: "success" | "error";
	onClose: () => void;
}

export function Alert({ message, type, onClose }: AlertProps) {
	useEffect(() => {
		const timer = setTimeout(() => {
			onClose();
		}, 3000);

		return () => clearTimeout(timer);
	}, [onClose]);

	return (
		<div
			className={`p-4 rounded-md mb-6 flex justify-between items-center ${
				type === "success"
					? "bg-green-100 border border-green-400 text-green-800"
					: "bg-red-100 border border-red-400 text-red-800"
			}`}
		>
			<span>{message}</span>
			<button
				type="button"
				onClick={onClose}
				className="font-bold text-lg cursor-pointer ml-4"
			>
				×
			</button>
		</div>
	);
}
