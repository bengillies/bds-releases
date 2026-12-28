// Application state belongs in Relay, not in the visual library.
export function enableBoardDrag(board, move) {
  let id,
    target,
    before,
    ghost,
    pointer,
    origin,
    moved = false;
  let frame, lastPoint;
  const clear = () => {
    board
      .querySelectorAll('[data-drop-active]')
      .forEach((n) => n.removeAttribute('data-drop-active'));
    board
      .querySelectorAll('[data-drag-source]')
      .forEach((n) => n.removeAttribute('data-drag-source'));
    ghost?.remove();
    ghost = undefined;
    target = undefined;
    before = undefined;
    id = undefined;
    pointer = undefined;
    moved = false;
    cancelAnimationFrame(frame);
  };
  const locate = (x, y) => {
    board
      .querySelectorAll('[data-drop-active]')
      .forEach((n) => n.removeAttribute('data-drop-active'));
    const lane = document.elementFromPoint(x, y)?.closest('.bds-lane');
    target = lane?.dataset.status;
    before = undefined;
    if (!lane) return;
    lane.dataset.dropActive = 'true';
    const card = document.elementFromPoint(x, y)?.closest('[data-issue-id]');
    if (card && card.dataset.issueId !== id) {
      const rect = card.getBoundingClientRect();
      before =
        y < rect.top + rect.height / 2
          ? card.dataset.issueId
          : card.nextElementSibling?.dataset.issueId;
    }
  };
  const autoScroll = () => {
    if (!moved || !lastPoint) return;
    const { x, y } = lastPoint;
    const distance = y > innerHeight - 70 ? 18 : y < 70 ? -18 : 0;
    if (distance) {
      window.scrollBy({ top: distance, behavior: 'instant' });
      locate(x, y);
    }
    frame = requestAnimationFrame(autoScroll);
  };
  board.addEventListener('dragstart', (event) => {
    if (
      event.target.closest('input,select,a,summary') &&
      !event.target.closest('[data-drag-card]')
    ) {
      event.preventDefault();
      return;
    }
    const card = event.target.closest('[data-issue-id]');
    if (!card) return;
    id = card.dataset.issueId;
    event.dataTransfer.setData('text/plain', id);
    event.dataTransfer.effectAllowed = 'move';
    card.dataset.dragSource = 'true';
  });
  board.addEventListener('dragover', (event) => {
    if (!id) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    locate(event.clientX, event.clientY);
  });
  board.addEventListener('drop', (event) => {
    if (!id) return;
    event.preventDefault();
    const selected = id;
    locate(event.clientX, event.clientY);
    const status = target,
      anchor = before;
    clear();
    if (status) move(selected, status, anchor);
  });
  board.addEventListener('dragend', clear);
  board.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('[data-drag-card]');
    if (!handle || event.button !== 0) return;
    event.preventDefault();
    id = handle.dataset.dragCard;
    pointer = event.pointerId;
    origin = { x: event.clientX, y: event.clientY };
    handle.setPointerCapture(pointer);
  });
  board.addEventListener('pointermove', (event) => {
    if (pointer !== event.pointerId) return;
    if (!moved && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) < 6) return;
    if (!moved) {
      moved = true;
      const card = board.querySelector(`[data-issue-id="${id}"]`);
      ghost = card.cloneNode(true);
      ghost.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      ghost.removeAttribute('data-issue-id');
      ghost.classList.add('bds-drag-ghost');
      ghost.style.width = `${card.getBoundingClientRect().width}px`;
      ghost.setAttribute('aria-hidden', 'true');
      ghost.inert = true;
      document.body.append(ghost);
      card.dataset.dragSource = 'true';
      frame = requestAnimationFrame(autoScroll);
    }
    ghost.style.left = `${event.clientX + 12}px`;
    ghost.style.top = `${event.clientY + 12}px`;
    lastPoint = { x: event.clientX, y: event.clientY };
    locate(event.clientX, event.clientY);
  });
  board.addEventListener('pointerup', (event) => {
    if (pointer !== event.pointerId) return;
    const selected = id,
      status = target,
      anchor = before,
      commit = moved;
    clear();
    if (commit && status) move(selected, status, anchor);
  });
  // Native HTML dragging cancels its pointer stream; that must not clear the
  // separate drag session before dragover/drop (Chromium and Firefox do this).
  board.addEventListener('pointercancel', (event) => {
    if (pointer === event.pointerId) clear();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && id) clear();
  });
}
