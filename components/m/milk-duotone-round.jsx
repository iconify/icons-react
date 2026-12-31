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

.vo6_vyboh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17 6l3 4v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l3-4V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2Z");
}

.yhpitcsjm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 6l3 4v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l3-4V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2zM7 6l3 4v11m0-11h10m-5 3s-2 1.5-2 3a2 2 0 1 0 4 0c0-1.5-2-3-2-3");
}
</style><g class="ft5dv1b6b"><path class="vo6_vyboh"/><path class="yhpitcsjm"/></g>`,
		"fallback": "coolicons:milk-duotone-round",
	});
}

export default Component;
