export default {
	async fetch(request): Promise<Response> {
		const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
		return new Response(ip + "\n", {
			headers: { "Content-Type": "text/plain" },
		});
	},
} satisfies ExportedHandler;
