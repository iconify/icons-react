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

.qnr75bc3d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.168 15.168A4 4 0 0 0 10 18v1.792l-.585.801C6.031 18.137 3.006 14.372 3 10a7 7 0 1 1 14 .12a4 4 0 0 0-1.832 1.048ZM14 18l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.ybd9pha-s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.414 20.593C6.505 18.485 3 14.681 3 10a7 7 0 1 1 14 0M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m6 12v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="qnr75bc3d"/><path class="ybd9pha-s"/></g>`,
		"fallback": "coolicons:map-pin-edit-corner-duotone-round",
	});
}

export default Component;
