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
		"content": `<style>.aqwhrzbjr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11 19H3V5h18v6h-6.328a6.03 6.03 0 0 0-2.264 2.811a1 1 0 0 1-.227.344A4 4 0 0 0 11 17Z");
}

.ft5dv1b6b {
  fill: none;
}

.zs6ms3bdu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v6M3 5l6 6h6l6-6m-6 12h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="aqwhrzbjr"/><path class="zs6ms3bdu"/></g>`,
		"fallback": "coolicons:mail-lock-corner-duotone-sharp",
	});
}

export default Component;
