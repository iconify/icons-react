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

.szj47-b4r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11a2 2 0 0 1 2 2v5H3v-7Z");
}

.ul9rxx5mi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7v14m0-10h16a2 2 0 0 1 2 2v8M3 18h18M7 11v7m7-15v4m-2-2h4");
}
</style><g class="ft5dv1b6b"><path class="szj47-b4r"/><path class="ul9rxx5mi"/></g>`,
		"fallback": "coolicons:hospital-bed-duotone",
	});
}

export default Component;
