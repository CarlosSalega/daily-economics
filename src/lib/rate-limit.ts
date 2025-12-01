/**
 * Enhanced rate limiter with logging and configurable limits per endpoint
 * Default: 5 attempts per IP every 15 minutes
 * Login: 3 attempts per IP every 15 minutes (more strict)
 */

interface RateLimitEntry {
	count: number;
	resetAt: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();

setInterval(() => {
	const now = Date.now();
	for (const [key, entry] of rateLimitMap.entries()) {
		if (now > entry.resetAt) {
			rateLimitMap.delete(key);
		}
	}
}, 30 * 60 * 1000);

export interface RateLimitConfig {
	maxAttempts?: number;
	windowMs?: number;
	endpoint?: string;
}

export interface RateLimitResult {
	allowed: boolean;
	remaining: number;
	resetAt: number;
}

const DEFAULT_MAX_ATTEMPTS = 5;
const DEFAULT_WINDOW_MS = 15 * 60 * 1000;

const ENDPOINT_CONFIGS: Record<
	string,
	{ maxAttempts: number; windowMs: number }
> = {
	login: { maxAttempts: 3, windowMs: 15 * 60 * 1000 },
	register: { maxAttempts: 5, windowMs: 15 * 60 * 1000 },
	comments: { maxAttempts: 10, windowMs: 15 * 60 * 1000 },
	upload: { maxAttempts: 5, windowMs: 15 * 60 * 1000 },
	posts: { maxAttempts: 5, windowMs: 15 * 60 * 1000 },
};

function logRateLimitEvent(
	ip: string,
	endpoint: string,
	allowed: boolean,
	remaining: number
) {
	const timestamp = new Date().toISOString();
	const status = allowed ? "ALLOWED" : "BLOCKED";
	const message = `[RATE_LIMIT] ${timestamp} | ${status} | IP: ${ip} | Endpoint: ${endpoint} | Remaining: ${remaining}`;

	if (!allowed) {
		console.warn(message);
	} else if (remaining <= 1) {
		console.log(message);
	}
}

export function checkRateLimit(
	ip: string,
	config: RateLimitConfig = {}
): RateLimitResult {
	const endpoint = config.endpoint || "default";
	const endpointConfig = ENDPOINT_CONFIGS[endpoint];

	const maxAttempts =
		config.maxAttempts ||
		endpointConfig?.maxAttempts ||
		DEFAULT_MAX_ATTEMPTS;
	const windowMs =
		config.windowMs || endpointConfig?.windowMs || DEFAULT_WINDOW_MS;

	const key = `${ip}:${endpoint}`;
	const now = Date.now();
	const entry = rateLimitMap.get(key);

	if (!entry || now > entry.resetAt) {
		const resetAt = now + windowMs;
		rateLimitMap.set(key, { count: 1, resetAt });

		const result = {
			allowed: true,
			remaining: maxAttempts - 1,
			resetAt,
		};

		logRateLimitEvent(ip, endpoint, true, result.remaining);
		return result;
	}

	if (entry.count < maxAttempts) {
		entry.count++;
		const result = {
			allowed: true,
			remaining: maxAttempts - entry.count,
			resetAt: entry.resetAt,
		};

		logRateLimitEvent(ip, endpoint, true, result.remaining);
		return result;
	}

	const result = {
		allowed: false,
		remaining: 0,
		resetAt: entry.resetAt,
	};

	logRateLimitEvent(ip, endpoint, false, 0);
	return result;
}
