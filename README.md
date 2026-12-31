# EAF Tailwindcss Demo
<p align="center">
  <img width="800" src="./screenshot.png">
</p>

This repository provides the [Tailwindcss](https://tailwindcss.com) Demo application for the [Emacs Application Framework](https://github.com/emacs-eaf/emacs-application-framework).

### Load application

[Install EAF](https://github.com/emacs-eaf/emacs-application-framework#install) first, then add below code in your emacs config:

```Elisp
(add-to-list 'load-path "~/.emacs.d/site-lisp/emacs-application-framework/")
(require 'eaf)
(require 'eaf-vue-tailwindcss)
```

### Development

Use Node.js 22.13+ (22.x) or 24+ and npm. Tailwind CSS 4 requires a recent Qt WebEngine with Chromium 111 or newer. Run `npm ci` to install the locked dependencies, then `npm run serve` for the Vite development server.

Run `npm run lint` and `npm run build` before opening the demo with `M-x eaf-open-tailwindcss`. EAF loads the built `dist/index.html` from disk. Rebuild after editing the Vue components or Tailwind styles.
