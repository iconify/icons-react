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

.om-f0bg5c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 5h14a2 2 0 0 1 2 2v6h-6v-3a1 1 0 0 0-1-1H3Z");
}

.z79ecuvvl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5h14a2 2 0 0 1 2 2v6h-6v-3a1 1 0 0 0-1-1H3zm0-2v8m8 2h10M4 21c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2");
}
</style><g class="ft5dv1b6b"><path class="om-f0bg5c"/><path class="z79ecuvvl"/></g>`,
		"fallback": "coolicons:waste-water-duotone",
	});
}

export default Component;
