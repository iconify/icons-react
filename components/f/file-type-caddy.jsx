import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bnkkieb6j {
  stop-color: var(--svg-color--0059d1, #0059d1);
}

.ep91z-bat {
  d: path("M13 14.25a1 1 0 0 1-2.2 0v-3.43c0-2.5 2.05-4.54 4.54-4.54s4.54 2.05 4.54 4.54v3.43a1 1 0 0 1-2.2 0v-3.43c0-1.28-1.06-2.33-2.34-2.33S13 9.54 13 10.82z");
}

.fqys1vb-z {
  fill: var(--svg-color--22b638, #22b638);
}

.id-gi902u {
  d: path("M3884.8 489.7c6.6-3.64 14.43-6.37 30.84-3.06c8.9 1.8 17.7 5.7 24.24 9.74c8.3 5.1 17.04 13.05 22.3 25.8c7.1 17.26 5.37 33.44.4 48.25c-4.65 13.85-11.9 22.8-21.2 30.75a63 63 0 0 1-15.6 9.97c.5 2.7.14 5.6-1.15 8.27a13.65 13.65 0 0 1-18.17 6.26a13.5 13.5 0 0 1-7.54-10.75a59.7 59.7 0 0 1-39-10.96c-2.3-1.6-4.94-4-5.35-4.36c-5.4-4.85-13.7-14.14-17.53-30.4a64 64 0 0 1 13.76-55.55s.6-1.1 1.5-2.5l.47-.8a20.4 20.4 0 0 1 1.13-11.83a20.6 20.6 0 0 1 26.82-11.12q2.2.93 4.1 2.27m37.8 114.82a61 61 0 0 0 14.52-7.35a55 55 0 0 0 11.95-11.33a43 43 0 0 0 6.35-11.28c5.2-13 5.33-31.3-3.5-47.13c-.16-.3-3.76-7.7-12.9-16.8c-.17-.2-2.7-2.86-6.93-6.23a60 60 0 0 0-20.85-10.6c-12.5-3.35-20.75-1.3-22.65-.55a20.6 20.6 0 0 1 3.23 21c-1.2 2.87-3.1 6-5.26 7.97c-.13 2 3.24 18.73 3.24 18.73l-3.81 15.23c-1.16-1.81-12.4-27.32-13.52-29.3c0 0-4.23-.18-7.47-1.52a20.4 20.4 0 0 1-10.77-10.4l-.48.48c-.21.2-.48.48-1.93 3.15c-9.36 17.2-8.72 36.51-1.85 51.9a72 72 0 0 0 17.38 23.48c.06.06 6.6 6.29 16.72 10.82a64 64 0 0 0 15.4 4.54q.27-.9.71-1.8a13.5 13.5 0 0 1 5.37-5.77l-7.36-12.5s5.78 1.54 8.91-3.09l3.9 13.38s3.3-.25 7.35 1.7c1.66.83 3.1 1.95 4.25 3.27m-8.1 4.63a4.8 4.8 0 0 0-6.57 6.09a4.78 4.78 0 0 0 8.8.35a4.84 4.84 0 0 0-2.23-6.44m-44.85-95a8.44 8.44 0 0 0 10.95-4.55a8.4 8.4 0 0 0-4.54-10.95a8.4 8.4 0 0 0-10.95 4.54a8.4 8.4 0 0 0 4.54 10.95");
}

.nn8v99s3a {
  d: path("M20.25 21.74v-6.4h-9.82v4.13a5 5 0 0 0-2.2-.6v-3.9c0-1 .81-1.82 1.82-1.82h10.58c1 0 1.82.82 1.82 1.82v7.15c0 1-.81 1.82-1.82 1.82l-7.06-.02l-.08-.51l1.9-1.67z");
}

.x80g5lbqz {
  stop-color: var(--svg-color--23d93b, #23d93b);
}

.xnbt_bbwx {
  stop-color: var(--svg-color--77c4f7, #77c4f7);
}
</style><g transform="translate(.2)scale(.99107)"><path fill="url(#SVG1stRkdsC)" transform="rotate(255 369.18 364.16)scale(.20431)" class="id-gi902u"/><g class="fqys1vb-z"><path class="ep91z-bat"/><path class="nn8v99s3a"/></g><linearGradient id="SVG1stRkdsC" x2="1" gradientTransform="rotate(146.8 1910.57 846.06)scale(195.28)" gradientUnits="userSpaceOnUse"><stop offset="0" class="x80g5lbqz"/><stop offset=".33" class="xnbt_bbwx"/><stop offset="1" class="bnkkieb6j"/></linearGradient></g>`,
		"fallback": "vscode-icons:file-type-caddy",
	});
}

export default Component;
