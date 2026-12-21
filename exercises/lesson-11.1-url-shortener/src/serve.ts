import { ConfigSchema, createShortener } from './app';

const shortOrigin = process.env.SHORT_ORIGIN ?? 'http://localhost:3000';
const config = ConfigSchema.parse({
	PORT: process.env.PORT,
	SHORT_ORIGIN: shortOrigin,
	BLOCK_SIZE: process.env.BLOCK_SIZE,
	SECRET: process.env.SECRET
});
const { app, clicks } = createShortener(config);

const flusher = setInterval(() => clicks.flush(), 1_000);
const server = app.listen(config.PORT, '127.0.0.1', () => {
	const address = server.address();
	const port = address !== null && typeof address !== 'string' ? address.port : 3000;
	console.log(`URL shortener running: ${shortOrigin} (http://127.0.0.1:${port})`);
});

const shutdown = (): void => {
	clearInterval(flusher);
	server.close(() => {
		clicks.flush();
		process.exit(0);
	});
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
