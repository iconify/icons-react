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
		"content": `<style>.b1phrp89g {
  d: path("M16 2c7.73 0 10.7 4.79 10.7 14S23.72 30 16 30S5.3 25.22 5.3 16S8.28 2 16 2m3.54 20.4c-1 0-1.56.27-2 .5c-.38.18-.67.33-1.34.33c-.66 0-.95-.15-1.34-.34c-.44-.22-.98-.5-1.99-.5s-1.55.28-2 .5c-.37.2-.67.34-1.33.34v1.46c1 0 1.55-.27 2-.5c.37-.18.67-.33 1.33-.33s.96.15 1.34.34c.44.22.99.5 2 .5c1 0 1.55-.28 1.99-.5c.38-.2.68-.34 1.34-.34s.95.15 1.34.34c.44.22.98.5 1.99.5v-1.47c-.66 0-.96-.15-1.34-.34c-.44-.22-.99-.5-2-.5m.48-14.62c.76-.68 0-1.92-.94-1.55a5 5 0 0 0-1.46.91a5 5 0 0 0-1.4 2.27a5 5 0 0 0-1.41-2.27a5 5 0 0 0-1.46-.9c-.95-.38-1.7.86-.95 1.54l2.78 2.52A5.7 5.7 0 0 0 12 9.3a6 6 0 0 0-1.85.3c-.97.33-.7 1.79.32 1.79h3.88A5 5 0 0 0 12 12.55q-.66.6-1.05 1.36c-.47.9.69 1.78 1.44 1.1l3.14-2.82l-.24 7.77q0 .15-.12.26l-.3-.15c-.44-.22-.99-.49-2-.49s-1.55.27-1.99.5c-.38.18-.68.33-1.34.33v1.46c1 0 1.56-.27 2-.49c.38-.19.67-.34 1.34-.34s.95.15 1.34.34c.44.22.98.5 1.99.5s1.55-.28 2-.5c.37-.19.67-.34 1.33-.34s.96.15 1.34.34c.44.22.99.5 2 .5V20.4c-.66 0-.97-.15-1.35-.34c-.44-.22-.98-.5-1.99-.5s-1.55.28-2 .5l-.32.15a.4.4 0 0 1-.14-.27l-.24-7.8L20.02 15c.76.69 1.91-.2 1.44-1.1a5 5 0 0 0-1.05-1.36a5 5 0 0 0-2.34-1.16h3.88c1.03 0 1.29-1.45.32-1.78a5.7 5.7 0 0 0-5.03.67z");
}

.s4ciw3uqj {
  stop-color: var(--svg-color--69bc75, #69bc75);
}

.ww-7bccfd {
  stop-color: var(--svg-color--39af46, #39af46);
}
</style><defs><linearGradient id="SVGlO8mPeYo" x1="0" x2="32" y1="16" y2="16" gradientUnits="userSpaceOnUse"><stop class="s4ciw3uqj"/><stop offset="1" class="ww-7bccfd"/></linearGradient></defs><path fill="url(#SVGlO8mPeYo)" class="b1phrp89g"/>`,
		"fallback": "vscode-icons:file-type-tanstack-router",
	});
}

export default Component;
