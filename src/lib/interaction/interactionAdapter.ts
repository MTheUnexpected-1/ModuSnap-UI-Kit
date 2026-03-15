export type LinkReleaseAction = 'context menu' | 'search box';

export type ConnectionDraft = {
  nodeId: string;
  handleId: string | null;
  handleType: 'source' | 'target';
};

export function normalizeLinkReleaseAction(value: unknown, fallback: LinkReleaseAction): LinkReleaseAction {
  const normalized = String(value || '').toLowerCase();
  if (normalized === 'context menu') return 'context menu';
  if (normalized === 'search box') return 'search box';
  return fallback;
}

export function resolveLinkReleaseAction(params: {
  shiftKey: boolean;
  baseAction: LinkReleaseAction;
  shiftAction: LinkReleaseAction;
}) {
  return params.shiftKey ? params.shiftAction : params.baseAction;
}

export function isDropOnEmptyCanvas(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (!target.closest('.react-flow')) return false;
  if (target.closest('.react-flow__handle')) return false;
  if (target.closest('.react-flow__node')) return false;
  if (target.closest('.react-flow__edge')) return false;
  if (target.closest('.react-flow__controls')) return false;
  if (target.closest('.react-flow__minimap')) return false;
  return true;
}

export function isDropOnEmptyCanvasHitTest(params: {
  target: EventTarget | null;
  clientX: number;
  clientY: number;
}) {
  const target = params.target instanceof HTMLElement ? params.target : null;
  const pointTarget = document.elementFromPoint(params.clientX, params.clientY) as HTMLElement | null;
  const activeTarget = pointTarget || target;
  const flowRoot = (activeTarget?.closest('.react-flow') || document.querySelector('.react-flow')) as HTMLElement | null;
  const pane = (flowRoot?.querySelector('.react-flow__pane') || activeTarget?.closest('.react-flow__pane')) as HTMLElement | null;
  if (!flowRoot || !pane) return false;

  const paneRect = pane.getBoundingClientRect();
  const insidePane = params.clientX >= paneRect.left
    && params.clientX <= paneRect.right
    && params.clientY >= paneRect.top
    && params.clientY <= paneRect.bottom;
  if (!insidePane) return false;

  if (activeTarget?.closest('.react-flow__handle')) return false;
  if (activeTarget?.closest('.react-flow__node')) return false;
  if (activeTarget?.closest('.react-flow__edge')) return false;
  if (activeTarget?.closest('.react-flow__controls')) return false;
  if (activeTarget?.closest('.react-flow__minimap')) return false;
  return true;
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function getHandleCenter(params: {
  nodeId: string;
  handleType: 'source' | 'target';
  handleId?: string | null;
}) {
  const prefix = params.handleType === 'source' ? 'source' : 'target';
  const selectors = [
    params.handleId
      ? `.react-flow__handle[data-nodeid="${params.nodeId}"][data-handleid="${params.handleId}"][data-id^="${params.nodeId}-${prefix}"]`
      : '',
    params.handleId
      ? `.react-flow__handle[data-nodeid="${params.nodeId}"][data-handleid="${params.handleId}"]`
      : '',
    `.react-flow__handle[data-nodeid="${params.nodeId}"][data-handlepos="${params.handleType === 'source' ? 'right' : 'left'}"]`,
  ].filter(Boolean);

  for (const selector of selectors) {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return null;
}

export function shouldDisconnectEdgeByEndpointClick(params: {
  event: MouseEvent;
  sourceNodeId: string;
  sourceHandleId?: string | null;
  targetNodeId: string;
  targetHandleId?: string | null;
  thresholdPx?: number;
}) {
  const click = { x: params.event.clientX, y: params.event.clientY };
  const threshold = Number.isFinite(params.thresholdPx) ? Number(params.thresholdPx) : 18;

  const sourceCenter = getHandleCenter({
    nodeId: params.sourceNodeId,
    handleType: 'source',
    handleId: params.sourceHandleId,
  });
  const targetCenter = getHandleCenter({
    nodeId: params.targetNodeId,
    handleType: 'target',
    handleId: params.targetHandleId,
  });

  if (sourceCenter && distance(click, sourceCenter) <= threshold) return true;
  if (targetCenter && distance(click, targetCenter) <= threshold) return true;
  return false;
}
