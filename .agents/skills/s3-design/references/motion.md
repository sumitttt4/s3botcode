# Motion

Based on Emil Kowalski's design-engineering principles (Sonner, Vaul), applied to S3botcode. AGENTS.md adds a hard rule: no continuously repainting animation; performance first.

## Decide before animating

1. **How often is it seen?** Hundreds of times a day (command palette, keyboard actions, sidebar switching): no animation. Tens of times: minimal. Occasional (dialogs, drawers, toasts): standard. Rare (onboarding, the landing page, a bot being hatched): room for delight.
2. **What is it for?** Spatial consistency, state change, explanation, feedback, or avoiding a jarring jump. "Looks cool" is not a reason on a frequent path.
3. **Never animate a keyboard-initiated action.**

## How

- Enter and respond with ease-out; move on screen with ease-in-out; hover and colour with ease; never ease-in. Use the strong custom curves in [tokens](tokens.md).
- UI under 300ms. Exit faster than enter. Slow only where the user is deciding (hold-to-confirm), fast where the system responds.
- Press feedback on anything pressable: `scale(0.97)`, 100–160ms.
- Enter from `scale(0.95)` + opacity 0, never `scale(0)`.
- Popovers scale from their trigger (`transform-origin: var(--transform-origin)`); modals stay centred.
- Tooltips: delay the first; open neighbours instantly.
- Interruptible UI uses CSS transitions, not keyframes. Predetermined sequences may use CSS animations or WAAPI.
- Animate only `transform` and `opacity` (and `clip-path` for reveals). Don't animate width, height, margin.
- Stagger lists 30–80ms per item; never block interaction while it plays.
- When a crossfade looks like two objects swapping, add a light blur (≤ 8px) during it.
- Hover effects only under `@media (hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion`: keep opacity/colour changes, drop movement. The site's `MotionRoot` already sets `reducedMotion="user"`.
- With Motion ≥ 14.2, `x`/`y`/`scale` are hardware accelerated; layout animations still run on the main thread, so avoid them on busy screens.

## Marketing motion (site, video)

Explanatory motion may run longer and bolder: punch-ins, pops on a beat, clip-path reveals that show text streaming. Still one idea per moment, and every moving pixel is real UI.

Review motion frame by frame (slow it 2–5×) and again the next day.
