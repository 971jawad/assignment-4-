# React Assignment 4 — Jawad Ahmed

BSIT 4-A · Web Systems & Technologies · Bahria University Lahore Campus

## Run

Open index.html in a browser (internet required for React and ReactDOM 18.2.0 from the pinned CDN). No build is needed to view. For changes to JSX, run npm install and npm run build.

## Exercises

1. App: counter increments and decrements using useState.
2. ToggleButton: useState toggles background red and green.
3. WelcomeMessage: name prop with Guest as the default, both cases demonstrated.
4. ParentComponent and ChildComponent: string passed via props and displayed in a paragraph.
5. ShoppingList: array state, controlled input, add and delete by ID.

Source: src/App.jsx. Browser code: assets/app.js. Styles: assets/styles.css.

## Viva notes

State is component-owned changing data; props are read-only inputs. Functional updates use the previous state. Spread and filter create new arrays instead of mutating state. useRef retains a unique ID counter across renders. preventDefault avoids reloading on form submission. Refresh resets the state.

## Deployment

Enable GitHub Pages in [Settings](https://github.com/971jawad/assignment-4-/settings/pages), choose Deploy from a branch, main and / (root), then Save. Expected URL: https://971jawad.github.io/assignment-4-/.

React and ReactDOM are MIT licensed.
