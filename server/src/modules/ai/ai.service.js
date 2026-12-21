import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';

const AI_TIMEOUT_MS = 12_000;

/**
 * Checks FastAPI AI service reachability.
 */
export async function checkAiHealth() {
  try {
    const res = await fetch(`${env.aiServiceUrl}/health`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      return { status: 'unreachable' };
    }
    const payload = await res.json();
    return {
      status: 'up',
      mode: payload?.data?.mode || 'jd-grounded',
    };
  } catch {
    return { status: 'unreachable' };
  }
}

/**
 * Fetches available market role benchmarks from the FastAPI AI service.
 */
export async function getEvaluationRoles() {
  try {
    const res = await fetch(`${env.aiServiceUrl}/api/v1/evaluate/roles`, {
      signal: AbortSignal.timeout(5000),
    });
    const payload = await res.json().catch(() => null);
    if (!res.ok || !payload?.success) {
      throw new ApiError(502, 'AI service returned an invalid response');
    }
    return payload.data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(503, 'AI intelligence service is currently unavailable');
  }
}

/**
 * Evaluates Basil's portfolio against job description requirements via FastAPI.
 */
export async function evaluatePortfolio({ targetRole, jobDescription }) {
  try {
    const res = await fetch(`${env.aiServiceUrl}/api/v1/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        target_role: targetRole,
        job_description: jobDescription,
      }),
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    });

    const payload = await res.json().catch(() => null);
    if (!res.ok || !payload?.success) {
      throw new ApiError(502, 'AI service returned an invalid response');
    }

    return payload.data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(503, 'AI intelligence service is currently unavailable');
  }
}
