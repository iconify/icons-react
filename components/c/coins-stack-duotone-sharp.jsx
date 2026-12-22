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

.oe2dv_bzo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 11c0 1.105 2.686 2 6 2s6-.895 6-2s-2.686-2-6-2s-6 .895-6 2m0 0v8c0 1.105 2.686 2 6 2s6-.895 6-2v-8M9 15c0 1.105 2.686 2 6 2s6-.895 6-2M3 5c0-1.105 2.686-2 6-2s6 .895 6 2M9 7c-3.314 0-6-.895-6-2v8l2 1M3 9l2 1");
}

.rhgaovbav {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M15 13c-3.314 0-6-.895-6-2s2.686-2 6-2s6 .895 6 2s-2.686 2-6 2");
}
</style><g class="ft5dv1b6b"><path class="rhgaovbav"/><path class="oe2dv_bzo"/></g>`,
		"fallback": "coolicons:coins-stack-duotone-sharp",
	});
}

export default Component;
