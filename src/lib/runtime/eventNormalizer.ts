export type ModusnapJobStatus =
  | 'created'
  | 'validated'
  | 'queued'
  | 'running'
  | 'succeeded'
  | 'failed'
  | 'canceled';

export type ModusnapRuntimeEvent = {
  eventId: string;
  jobId: string;
  ts: string;
  type: string;
  status: ModusnapJobStatus;
  message?: string;
  progress?: {
    value: number;
    max?: number;
    percent?: number;
  };
  raw?: unknown;
};

function nowIso() {
  return new Date().toISOString();
}

export function normalizeQueueState(input: {
  jobId: string;
  promptId: string;
  queueRunning: Array<any>;
  queuePending: Array<any>;
  historyHit: any;
  canceled?: boolean;
  failedMessage?: string;
}): ModusnapRuntimeEvent {
  const { jobId, promptId, queueRunning, queuePending, historyHit, canceled, failedMessage } = input;
  const eventId = `${jobId}:${Date.now()}`;

  if (canceled) {
    return {
      eventId,
      jobId,
      ts: nowIso(),
      type: 'job.canceled',
      status: 'canceled',
      message: 'Job canceled by user request.',
    };
  }

  if (failedMessage) {
    return {
      eventId,
      jobId,
      ts: nowIso(),
      type: 'job.error',
      status: 'failed',
      message: failedMessage,
    };
  }

  if (historyHit) {
    return {
      eventId,
      jobId,
      ts: nowIso(),
      type: 'job.completed',
      status: 'succeeded',
      message: 'ComfyUI history contains completed outputs for this prompt.',
      raw: historyHit,
    };
  }

  const running = queueRunning.some((entry) => String(entry?.[1]) === String(promptId));
  if (running) {
    return {
      eventId,
      jobId,
      ts: nowIso(),
      type: 'job.progress',
      status: 'running',
      message: 'Job is currently running in ComfyUI queue.',
    };
  }

  const pendingIndex = queuePending.findIndex((entry) => String(entry?.[1]) === String(promptId));
  if (pendingIndex >= 0) {
    return {
      eventId,
      jobId,
      ts: nowIso(),
      type: 'job.queued',
      status: 'queued',
      message: `Job pending in queue position ${pendingIndex + 1}.`,
      progress: {
        value: pendingIndex + 1,
      },
    };
  }

  return {
    eventId,
    jobId,
    ts: nowIso(),
    type: 'job.queued',
    status: 'queued',
    message: 'Job submitted. Waiting for backend queue state.',
  };
}
