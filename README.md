```{=html}
<!-- DevGanga Amrit — README -->
```
::: {align="center"}
`<img src="public/images/devganga-logo-official.png" alt="DevGanga Amrit official logo" width="170" />`{=html}

```{=html}
<h1>
```
DEVGANGA AMRIT
```{=html}
</h1>
```
```{=html}
<p>
```
`<strong>`{=html}Sacred Ganga Jal · From Devprayag`</strong>`{=html}
```{=html}
</p>
```
```{=html}
<p>
```
A cinematic, responsive brand website inspired by Devprayag,
Uttarakhand.
```{=html}
</p>
```
```{=html}
<p>
```
`<img alt="React 18" src="https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white" />`{=html}
`<img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />`{=html}
`<img alt="Vite 6" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" />`{=html}
```{=html}
</p>
```
```{=html}
<p>
```
`<a href="https://rolysajwan.github.io/devganga-amrit-website/">`{=html}`<strong>`{=html}View
Website`</strong>`{=html}`</a>`{=html} ·
`<a href="https://github.com/rolysajwan/devganga-amrit-website">`{=html}`<strong>`{=html}Source
Code`</strong>`{=html}`</a>`{=html}
```{=html}
</p>
```
:::

------------------------------------------------------------------------

## ✨ About

**DevGanga Amrit** is a brand website concept built around the cultural
significance and sense of place associated with Devprayag, Uttarakhand.
It combines a river-inspired visual identity with a contemporary,
premium interface.

The design direction uses forest and river greens, warm ivory,
restrained gold accents, cinematic imagery, and a **Liquid Glass**
interface.

> **Project note:** The current bottle artwork is a concept visual---not
> confirmation of commercial availability, final packaging, or certified
> product claims.

## 🎨 Design Highlights

-   **Devprayag-inspired hero** with cinematic visual storytelling.
-   **Liquid Glass interface** using translucent surfaces, layered
    gradients, backdrop blur, subtle edge highlights, and depth.
-   **Responsive layout** designed for desktop and mobile.
-   **Animated brand presentation** with a dedicated logo-animation
    component and layered visual effects.
-   **Product showcase** using existing artwork and CSS perspective
    effects.
-   **Founder page** with a separate, dark, glass-forward visual
    language.
-   **Consistent palette** of forest green, river tones, warm ivory, and
    subtle gold.

The Liquid Glass treatment is implemented with web technologies and CSS.
It is an original visual treatment inspired by translucent interface
design, not Apple's proprietary rendering system.

## 🧰 Tech Stack

  -----------------------------------------------------------------------------------
  Technology                                      Role
  ----------------------------------------------- -----------------------------------
  [React](https://react.dev/)                     UI components

  [TypeScript](https://www.typescriptlang.org/)   Typed application code

  [Vite](https://vite.dev/)                       Development server and production
                                                  build

  [React Router](https://reactrouter.com/)        Client-side routing

  [GSAP](https://gsap.com/)                       Animation

  [Three.js](https://threejs.org/)                3D/web graphics dependency

  [Lucide React](https://lucide.dev/)             Interface icons

  GitHub Pages + GitHub Actions                   Hosting and deployment workflow
  -----------------------------------------------------------------------------------

## 🚀 Run Locally

**Requirements:** Node.js, npm, and Git.

### 1. Clone the repository

``` bash
git clone https://github.com/rolysajwan/devganga-amrit-website.git
cd devganga-amrit-website
```

### 2. Install dependencies

``` bash
npm ci
```

### 3. Start the development server

``` bash
npm run dev
```

Vite is configured to serve the development site on port **3000**.

### 4. Build and preview

``` bash
npm run build
npm run preview
```

## 📦 Available Scripts

  -----------------------------------------------------------------------
  Command                             Description
  ----------------------------------- -----------------------------------
  `npm run dev`                       Start the Vite development server

  `npm run build`                     Run TypeScript checks and create
                                      the production build

  `npm run preview`                   Preview the production build
                                      locally
  -----------------------------------------------------------------------

## 🗂️ Key Project Files

``` text
.
├── public/
│   ├── images/devganga-logo-official.png
│   ├── founder/index.html
│   └── living-glass-atmosphere.css
├── src/
│   ├── App.tsx
│   ├── design.css
│   ├── style.css
│   └── effects.ts
├── .github/workflows/deploy.yml
├── index.html
├── package.json
├── package-lock.json
└── vite.config.ts
```

This is a guide to key files, not an exhaustive listing of the
repository.

## 🌐 Deployment

The project is configured for **GitHub Pages**.

-   **Website:** https://rolysajwan.github.io/devganga-amrit-website/
-   **Deployment workflow:** `.github/workflows/deploy.yml`
-   **Build output:** `dist/`
-   **Vite base path:** `/devganga-amrit-website/`

The workflow builds the site and deploys the generated `dist/`
directory. Check the repository's **Actions** tab for the latest
deployment status.

## ⚠️ Product Visual & Safety Note

The bottle artwork in this repository is a **concept visual**, not proof
of a confirmed commercial product. The site retains the **"NOT FOR
DRINKING"** disclaimer. Do not treat this repository as evidence of
product availability, laboratory testing, certification, or unverified
health or purity claims.

The current product presentation uses existing artwork with CSS
perspective/tilt effects. The repository does **not** contain a
confirmed production-ready bottle 3D model (`.glb` / `.gltf`); the
presentation should not be described as a genuine 3D bottle mesh.

## 🤝 Contributing

Suggestions and improvements are welcome. Preserve approved brand
assets, logo animation, responsive navigation, visual effects, and
mobile layout when making changes. Before submitting changes, run:

``` bash
npm run build
```

## 📄 License

No license is currently specified. Unless a license is added to the
repository, do not assume the source code or brand assets are available
for unrestricted reuse.

------------------------------------------------------------------------

::: {align="center"}
`<strong>`{=html}DEVGANGA AMRIT`</strong>`{=html}`<br />`{=html}
`<sub>`{=html}Sacred Ganga Jal · From
Devprayag`</sub>`{=html}`<br />`{=html} `<sub>`{=html}Built with care,
inspired by Devprayag.`</sub>`{=html}
:::
