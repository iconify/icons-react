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

.opilg5b5o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.961 10.808l-.007.072l-.016.144l.977.119a4.01 4.01 0 0 0-2.888 3.344l-1.475 3.06l.007.013l.716.678A19.4 19.4 0 0 1 10 21c-3-2-7-6-7-11a6.999 6.999 0 1 1 14 0a9 9 0 0 1-.044.904Z");
}

.ytwhrvbid {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.275 18.238A19.4 19.4 0 0 1 10 21c-3-2-7-6-7-11a7 7 0 1 1 14 0q0 .458-.044.904M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m10 6v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="opilg5b5o"/><path class="ytwhrvbid"/></g>`,
		"fallback": "coolicons:map-pin-warning-corner-duotone-round",
	});
}

export default Component;
