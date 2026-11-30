# Review checklist

Run before showing work. Report which items you checked and what failed.

**Look**

- [ ] Only black, white and greys; any colour has a semantic reason and a word beside it.
- [ ] Manrope only (mono for code). Sizes not inflated; hierarchy from weight and grey.
- [ ] Bot faces are seeded pixel faces; no mascots or borrowed art.
- [ ] Textures are still; nothing repaints continuously.
- [ ] Light mode is pure white, dark mode pure black.

**Words**

- [ ] Copy is ours, short and plain; no lines lifted from references.
- [ ] Buttons are verbs; empty states say what appears and how to start.
- [ ] Claims are true for the shipped product (no fake capabilities; provider limits stated honestly).

**Feel**

- [ ] Pressables give press feedback; nothing enters from `scale(0)`; no ease-in.
- [ ] No animation on keyboard or very frequent actions; UI motion under 300ms.
- [ ] Reduced motion respected; hover gated to pointer devices.
- [ ] Interactive demos respond visibly when tapped.

**Works**

- [ ] Real render checked at phone and desktop widths, light and dark.
- [ ] Keyboard path, focus-visible, contrast ≥ 4.5:1 for body text.
- [ ] Loading, empty, error, disabled states exist where relevant.
- [ ] New app strings translated (`vp run i18n:check`).
- [ ] Demo data is fictional; no real names, paths or hosts on screen.
