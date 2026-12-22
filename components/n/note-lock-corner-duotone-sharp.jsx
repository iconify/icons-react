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

.ijngdxbpl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 10.083h-.965a6 6 0 0 0-6.628 3.727a1 1 0 0 1-.227.345A4 4 0 0 0 11 17v3H4V4h16Z");
}

.whjwrov5v {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20H4V4h16v6.083M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="ijngdxbpl"/><path class="whjwrov5v"/></g>`,
		"fallback": "coolicons:note-lock-corner-duotone-sharp",
	});
}

export default Component;
