# AUVERSE Studio

Editor core for building fictional chat scenes. Drafts are stored in the browser only.

    npm install
    npm run dev
    npm run build
    npm run typecheck
    npm test

## Included
Chat panels, cast manager, drag with grid snapping, pan and button zoom, undo/redo, duplicate/delete, autosave, PNG export.

Shortcuts: Ctrl/Cmd+Z undo, Shift+Ctrl/Cmd+Z redo, Ctrl/Cmd+D duplicate, Delete removes the selected panel.

## Not yet built
Accounts, backend, cloud sync, other panel types, image editing, other export formats, 3D interface, CI and Docker.

## Structure
    app/                 Next.js app router (layout, page, Tailwind entry)
    src/editor/          Pure model, history and tests (no React)
    src/store/           Zustand stores: studio (project, history, view) and theme
    src/lib/             Draft storage, PNG export
    src/hooks/           Keyboard shortcuts, theme sync
    src/components/      canvas/, panel/, cast/, shell/ (toolbar, tabs, layout), ui/

## Layout and theme
Phones (under 768px) show the canvas on top and a Panel / Cast tab bar below it. Wider screens show Cast | canvas | Panel side by side.
Dark mode is class-based (Auto / Light / Dark button) and defaults to the OS setting.

## Deploying
Vercel detects Next.js with no extra config. Phase 1 is frontend only; API routes and the backend come later.
