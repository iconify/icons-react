import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.n6343qpue {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0m-2.397 9.262l.065.023l.332-.926V16a9 9 0 0 0 1.508 5H3a6 6 0 0 1 2.435-4.826a6.01 6.01 0 0 1 5.332-.91l-.294.956Z");
}

.y7mko_p2q {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 7.767-5.736M17 16l-1-1h-1v1a5 5 0 0 0 5 5h1v-1l-1-1");
}
</style><g class="ft5dv1b6b"><path class="n6343qpue"/><path class="y7mko_p2q"/></g>`,
		"fallback": "coolicons:user-phone-corner-duotone-sharp",
	});
}

export default Component;
