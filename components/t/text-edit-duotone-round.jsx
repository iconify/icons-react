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

.hb5zi8zvd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 15v-3l8.293-8.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L12 15Z");
}

.ji76jdpuk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 15v-3l8.293-8.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L12 15zm6-9l3 3M3 21l3-3l3 3m4 0h8");
}
</style><g class="ft5dv1b6b"><path class="hb5zi8zvd"/><path class="ji76jdpuk"/></g>`,
		"fallback": "coolicons:text-edit-duotone-round",
	});
}

export default Component;
