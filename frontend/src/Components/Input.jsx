export default function Input({ message, setmessage, onclickhandler }) {
	return (
		<div className="flex gap-3">
			<input
				className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
				placeholder="Enter the message"
				value={message}
				onChange={(e) => setmessage(e.target.value)}
			/>

			<button
				className="bg-blue-500 hover:bg-blue-600 text-white px-5 rounded-lg transition"
				onClick={onclickhandler}
			>
				Send
			</button>
		</div>
	);
}
