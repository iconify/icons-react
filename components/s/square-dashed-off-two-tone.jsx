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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xc0lp-_pv {
  stroke-opacity: 0.4;
  d: path("M10.5 3L13.5 3M18 3C19.6569 3 21 4.3431 21 6M21 10.5L21 13.5M13.5 21L10.5 21M6 21C4.3431 21 3 19.6569 3 18M3 13.5L3 10.5");
}
</style><g class="nrj6p8qat"><path class="xc0lp-_pv"/><path class="ayo73pbzj"/></g>`,
		"fallback": "keyline-icons:square-dashed-off-two-tone",
	});
}

export default Component;
