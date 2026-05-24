export default function MessageBox({ message }) {
	return (
		<div className="flex">
			<div className="bg-blue-500 text-white px-4 py-2 rounded-2xl max-w-fit shadow">
				{message}
			</div>
		</div>
	);
}
