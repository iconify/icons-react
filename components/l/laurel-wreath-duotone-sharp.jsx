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

.jq2gfgb-j {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 3C4 5 4 7 6 9c3-1 3-4 1-6M3 9c0 4 1 5 5 5c0-4-1-5-5-5m0 7c2 3 6 3 8 1c-2-3-6-3-8-1M17 3c3 2 3 4 1 6c-3-1-3-4-1-6m4 6c0 4-1 5-5 5c0-4 1-5 5-5m0 7c-2 3-6 3-8 1c2-3 6-3 8-1M8 14l7 7m1-7l-7 7");
}

.kyey4ubku {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 9C3.666 6.664 4.45 4.702 7 3c2.01 2.013 1.984 5.002-1 6m12 0c-2.984-.998-3.01-3.987-1-6c2.55 1.702 3.334 3.664 1 6M8 14c-3.997-.001-4.999-1.003-5-5c3.997.001 4.999 1.003 5 5m8 0c.001-3.997 1.003-4.999 5-5c-.001 3.997-1.003 4.999-5 5m-5 3c-2 2-6 2-8-1c2-2 6-2 8 1m2 0c2-3 6-3 8-1c-2 3-6 3-8 1");
}
</style><g class="ft5dv1b6b"><path class="kyey4ubku"/><path class="jq2gfgb-j"/></g>`,
		"fallback": "coolicons:laurel-wreath-duotone-sharp",
	});
}

export default Component;
