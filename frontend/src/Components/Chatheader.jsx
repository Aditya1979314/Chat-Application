export default function Chatheader({ username }) {
	return (
		<div className="bg-blue-500 text-white px-6 py-4 flex items-center justify-between shadow-md">
			<h1 className="text-lg font-semibold">Chat App</h1>

			<div className="bg-white text-blue-500 px-3 py-1 rounded-full text-sm font-medium">
				{username}
			</div>
		</div>
	);
}
