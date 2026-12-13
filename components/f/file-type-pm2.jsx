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
		"content": `<style>.a05c9rbod {
  stop-color: var(--svg-color--ad1a92, #ad1a92);
}

.fkkxiuc6d {
  d: path("M22.82 26.98a3.7 3.7 0 0 0 1.5-1.4l5.21-8.07a2.9 2.9 0 0 0 .03-3.12l-5.13-8.33a3 3 0 0 0-1.24-1.04l-.83 1.28l1.05 1.63a.7.7 0 0 1-.2.94a.7.7 0 0 1-.95-.2l-.7-1.15l-.82 1.28l3.27 5.3a3.8 3.8 0 0 1-.52 4.18l-.09.1a.66.66 0 0 1-1.17-.3a.7.7 0 0 1 .1-.5l.36-.51a2.4 2.4 0 0 0 .06-2.54L19.97 10l-.85 1.31l1.61 2.64a3 3 0 0 1 .44 1.1l.01.1a3.4 3.4 0 0 1-.48 2.37l-1.92 3.05l.86 1.36l1.5-2.38a.65.65 0 0 1 .9-.2a.65.65 0 0 1 .2.9l-1.84 2.89l.84 1.32l4.8-7.54a2.1 2.1 0 0 0 0-2.16l-2.47-4.05a.64.64 0 0 1 .23-.9a.64.64 0 0 1 .86.22l2.63 4.2a3.2 3.2 0 0 1 0 3.09l-5.3 8.34Z");
}

.hochpbb9z {
  stop-color: var(--svg-color--ef27a3, #ef27a3);
}

.punhff_ux {
  stop-color: var(--svg-color--4c6cfb, #4c6cfb);
}

.qy5yg9kcy {
  stop-color: var(--svg-color--b518e0, #b518e0);
}

.shywmrbig {
  d: path("M2 16.14h13.99l7.2-11.12a4 4 0 0 0-1.91-.52l-1.17 1.83a.65.65 0 0 1-.9.2a.63.63 0 0 1-.2-.86l.72-1.17h-1.68l-3.22 5.37a4 4 0 0 1-3.38 1.79h-.85a.6.6 0 0 1-.43-.18a.6.6 0 0 1-.18-.44a.6.6 0 0 1 .17-.42a.6.6 0 0 1 .42-.18h.83a3 3 0 0 0 1.96-.79a3 3 0 0 0 .45-.57l2.72-4.58H14.9l-1.62 2.72a4.3 4.3 0 0 1-3.94 1.92h-3.4l-.9 1.35h3.2a.6.6 0 0 1 .47.18a.6.6 0 0 1 .18.44a.6.6 0 0 1-.17.4a.6.6 0 0 1-.4.17H4.29l-.94 1.45l9.73-.12a3.2 3.2 0 0 0 2.08-1l2.59-4.24a.63.63 0 0 1 .86-.22a.64.64 0 0 1 .22.87l-2.21 3.7a4.5 4.5 0 0 1-1.45 1.51a3.4 3.4 0 0 1-1.8.56c-1.73 0-10.79.14-10.79.14A3 3 0 0 0 2 16.14");
}

.tcwhontlg {
  stop-color: var(--svg-color--3eb1ea, #3eb1ea);
}

.zdynjgbwa {
  stop-color: var(--svg-color--4807f1, #4807f1);
}
</style><defs><linearGradient id="SVGV9RiCcnk" x1="9.7" x2="16.3" y1="6.1" y2="16.3" href="#SVGallj1chx"><stop class="qy5yg9kcy"/><stop offset="1" class="zdynjgbwa"/></linearGradient><linearGradient id="SVGIfWQcEkR" x1="16.2" x2="10.7" y1="15.2" y2="8.6" href="#SVGallj1chx"><stop class="a05c9rbod"/><stop offset="1" class="hochpbb9z"/></linearGradient><linearGradient id="SVGallj1chx" x1="18.8" x2="30" gradientUnits="userSpaceOnUse"><stop class="tcwhontlg"/><stop offset="1" class="punhff_ux"/></linearGradient></defs><g fill="url(#SVGV9RiCcnk)"><path id="SVGkzZTMb5P" class="shywmrbig"/></g><use fill="url(#SVGIfWQcEkR)" href="#SVGkzZTMb5P" transform="matrix(1 0 0 -1 0 32.28)"/><path fill="url(#SVGallj1chx)" class="fkkxiuc6d"/>`,
		"fallback": "vscode-icons:file-type-pm2",
	});
}

export default Component;
