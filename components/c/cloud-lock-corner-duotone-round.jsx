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

.qymfmfbpj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.948 9.974h-.003l-.292.026a8 8 0 0 0-.628.074l-.071.008l-.081.019a6.004 6.004 0 0 0-4.851 5.332a1.1 1.1 0 0 1-.143.429A6 6 0 0 0 11 19H7A5 5 0 0 1 7 9c1.911-6.689 10.213-6.073 10.948.974");
}

.vj_7yj3it {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7A5 5 0 0 1 7 9c1.911-6.688 10.213-6.073 10.948.974M15 19a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="qymfmfbpj"/><path class="vj_7yj3it"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-duotone-round",
	});
}

export default Component;
