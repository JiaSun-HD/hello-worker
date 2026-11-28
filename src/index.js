export default {
	// Handle every incoming request
	async fetch(request) {
		const url = new URL(request.url);

		// Return JSON for the hello API
		if (url.pathname === "/api/hello") {
			return Response.json({ message: "Hello from Jia" });
		}

		// Any other path is not found
		return new Response("Not found", { status: 404 });
	},
};