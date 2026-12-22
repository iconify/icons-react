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
		"content": `<style>.e1bnvmyfm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18.091 9.649a10.42 10.42 0 0 0-7.594 2.224a4 4 0 0 0-1.457 2.524a4 4 0 0 0 .637 2.839l.003.004l1.152 1.728c.11.165.169.356.168.555V21H4V10l8-7l6.745 5.902Z");
}

.fg9ddtbqh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H4V10l8-7l6.744 5.901M15 18a2.83 2.83 0 0 1 4 0m-6-3a6.4 6.4 0 0 1 8 0m-4 6h.01");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="e1bnvmyfm"/><path class="fg9ddtbqh"/></g>`,
		"fallback": "coolicons:house-wifi-corner-duotone-sharp",
	});
}

export default Component;
