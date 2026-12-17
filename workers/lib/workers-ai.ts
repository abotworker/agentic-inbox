// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

/** The AI binding alone must never opt an existing deployment in. */
export function getWorkersAI(env: {
	AI?: Ai;
	WORKERS_AI_ENABLED?: boolean | string;
}): Ai | undefined {
	const flag = env.WORKERS_AI_ENABLED;
	return flag === true || flag === "true" ? env.AI : undefined;
}
