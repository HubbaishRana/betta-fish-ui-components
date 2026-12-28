# Betta: free betta fish UI components for React, Next.js, Vue and HTML

[![Betta demo: Fish Loader](media/betta.jpg)](https://motionmart.store/p/betta/fish-loader)

Betta is a free set of betta fish UI components. Six components: a loader, a button, a notification badge, an avatar generator, a progress bar and a toggle. MIT licensed. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/betta)**

Interface components made from a betta in a glass fish bowl, drawn under one overhead light: clear water, river gravel with caustics, a live plant, and a betta in your colour with a scaled, iridescent body and long translucent fins that drape, ripple and flare. Wait while the fish does laps of its bowl, press a button and it rises to snap up falling food flakes, count notifications as bubbles it blows into its nest under a floating leaf, give every name its own fish with a seeded tail and pattern, fill the bowl as a progress bar until the fish is tipped in, and switch a setting by making it flare. Every control is a real status, button, badge, image with a name field, progress bar or switch with keyboard support, and reduced motion shows each result without the movement.

## Components

| Component | What it does |
|---|---|
| [Fish Loader](https://motionmart.store/p/betta/fish-loader) | A loader made of a betta doing laps of its bowl: it swims a slow oval round the plant, turning side-on to head-on at each end, its long fins trailing and rippling and bubbles rising from the gravel. When loading ends it stops in front of you and flares. |
| [Feed Button](https://motionmart.store/p/betta/feed-button) | A call-to-action made of feeding time: press it and a pinch of food flakes drops in, they float on the surface and sink in slow spins, and the betta rises and snaps each one up with a ripple. |
| [Bubble Badge](https://motionmart.store/p/betta/bubble-badge) | A notification badge made of a betta's bubble nest: for each new notification the fish rises under the floating leaf and blows one more bubble into its nest; open it and the bubbles pop one by one. |
| [Fin Avatar](https://motionmart.store/p/betta/fin-avatar) | An avatar generator made of bettas: every name gets its own fish in a round porthole of water, with a tail shape and a pattern seeded from the name. Type a name and the old fish darts off as the new one swims in. |
| [Bowl Progress](https://motionmart.store/p/betta/bowl-progress) | A progress bar made of a fish bowl being filled: water pours in from above and climbs the curved glass, bubbles churn under the stream and the plant lifts as it is covered, and at 100 the betta is tipped in with a splash. |
| [Flare Toggle](https://motionmart.store/p/betta/flare-toggle) | A switch made of a betta: switch it on and the fish turns side-on and flares, every long fin spreading wide and the dark gill beard showing; switch it off and the fins fold and drape and it drifts back to cruising. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one component at a time or all 6 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/fish-loader.json
npx motionmart add betta
```

### With an AI coding agent

Claude Code can add Betta for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Betta components to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#1159d6`. Set `--betta-accent` (and `--betta-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --betta-accent: #c21d3a;
}
```

## Questions

### Are the fish pictures or video?

Neither. They are drawn in code, so the body and fins take any colour you set.

### Does the avatar generator give the same fish for the same name?

Yes. The tail shape and the pattern are seeded from the name.

### Does Betta work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Betta in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free component packs

- [Synapse](https://github.com/HubbaishRana/synapse-ai-ui-components): AI chat and voice UI components
- [Seek](https://github.com/HubbaishRana/seek-command-palette): command palette and search components
- [Stanza](https://github.com/HubbaishRana/stanza-text-editor-components): text editor components
- [Chassis](https://github.com/HubbaishRana/chassis-app-layout-components): app layout components
- [Reckon](https://github.com/HubbaishRana/reckon-calculator-components): calculator and timer components
- [Boba](https://github.com/HubbaishRana/boba-bubble-tea-ui-components): bubble tea UI components

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Betta is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
