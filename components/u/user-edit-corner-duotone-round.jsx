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

.kof15jbyt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8m5 15l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Zm-4 3H3a6.002 6.002 0 0 1 7.71-5.753l-.275.928A4 4 0 0 0 10 18Z");
}

.ni1n2i97i {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 7.71-5.753M14 21v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="kof15jbyt"/><path class="ni1n2i97i"/></g>`,
		"fallback": "coolicons:user-edit-corner-duotone-round",
	});
}

export default Component;
