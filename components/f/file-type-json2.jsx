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
		"content": `<style>.iknsdwuqa {
  fill: var(--svg-color--f5de19, #f5de19);
  d: path("M2.02 14.8a3 3 0 0 0 1.83-.6a2.8 2.8 0 0 0 .94-1.58a18 18 0 0 0 .25-3.45q.01-2.42.09-3.19a6 6 0 0 1 .49-1.97a4 4 0 0 1 .88-1.18a4 4 0 0 1 1.33-.68A8 8 0 0 1 9.65 2h.8v2.3H10a2.7 2.7 0 0 0-2 .54a4 4 0 0 0-.5 2.44a42 42 0 0 1-.16 4.82a5.5 5.5 0 0 1-.9 2.4A5 5 0 0 1 4.45 16a4.5 4.5 0 0 1 2.33 2.04a10 10 0 0 1 .72 4.51q0 2.84.06 3.38a2 2 0 0 0 .58 1.38a3 3 0 0 0 1.86.4h.45V30h-.8a7 7 0 0 1-2.07-.23a3.4 3.4 0 0 1-1.55-1.08a4 4 0 0 1-.8-1.9A28 28 0 0 1 5.05 23a19 19 0 0 0-.25-3.63a2.8 2.8 0 0 0-.94-1.58a3 3 0 0 0-1.83-.62Zm27.96 2.37a3 3 0 0 0-1.83.63a2.8 2.8 0 0 0-.94 1.58a19 19 0 0 0-.24 3.63a28 28 0 0 1-.2 3.76a4 4 0 0 1-.8 1.9a3.4 3.4 0 0 1-1.54 1.1a7 7 0 0 1-2.08.22h-.8v-2.28H22a3 3 0 0 0 1.86-.4a2 2 0 0 0 .59-1.38q.05-.54.05-3.38a10 10 0 0 1 .72-4.5A4.5 4.5 0 0 1 27.55 16a5 5 0 0 1-1.99-1.5a5.5 5.5 0 0 1-.9-2.4a42 42 0 0 1-.15-4.82a4 4 0 0 0-.5-2.44A2.7 2.7 0 0 0 22 4.29h-.45V2h.82a8 8 0 0 1 1.8.14a4 4 0 0 1 1.34.69A4 4 0 0 1 26.39 4a6 6 0 0 1 .48 1.97q.08.78.09 3.2a18 18 0 0 0 .25 3.44a2.8 2.8 0 0 0 .94 1.58a3 3 0 0 0 1.83.6Z");
}

.io6a7wb4n {
  d: path("M16 20.1c3.69 5.03 7.3-1.42 7.3-5.3c0-4.58-4.66-7.15-7.32-7.15a8.35 8.35 0 0 0 0 16.7c-.8-.1-3.6-.7-3.64-7.1c-.03-4.32 1.4-6.04 3.63-5.29a4.2 4.2 0 0 1 2.46 4.07a4.3 4.3 0 0 1-2.45 4.05");
}

.m35hepogj {
  d: path("M16 11.97c-2.46-.84-5.45 1.17-5.45 5.2c0 6.59 4.87 7.19 5.46 7.19a8.35 8.35 0 0 0 0-16.7c1.03-.14 5.5 1.1 5.5 7.2c0 4-3.34 6.16-5.51 5.24a4.2 4.2 0 0 1-2.46-4.07a4.3 4.3 0 0 1 2.45-4.06");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}
</style><defs><linearGradient id="SVGCVN0wbKI" x1="9.86" x2="21.63" y1="10.46" y2="22.23" gradientUnits="userSpaceOnUse"><stop offset="0"/><stop offset="1" class="vc--wpv5i"/></linearGradient><linearGradient id="SVG0IjeTbLo" x1="22.16" x2="10.39" y1="21.7" y2="9.93" href="#SVGCVN0wbKI"/></defs><path class="iknsdwuqa"/><path fill="url(#SVGCVN0wbKI)" transform="translate(-1.22 -1.23)scale(1.0765)" class="io6a7wb4n"/><path fill="url(#SVG0IjeTbLo)" transform="translate(-1.22 -1.23)scale(1.0765)" class="m35hepogj"/>`,
		"fallback": "vscode-icons:file-type-json2",
	});
}

export default Component;
