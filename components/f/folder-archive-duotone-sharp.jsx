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
		"content": `<style>.bv4vrl8tb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 20V4h7l2 2h9v14h-8M6 7h.01M8 9h.01M6 11h.01M8 15a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2");
}

.ft5dv1b6b {
  fill: none;
}

.p0thfecvq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 17V4h7l2 2h9v14h-8v-3a5 5 0 0 0-10 0");
}
</style><g class="ft5dv1b6b"><path class="p0thfecvq"/><path class="bv4vrl8tb"/></g>`,
		"fallback": "coolicons:folder-archive-duotone-sharp",
	});
}

export default Component;
