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
		"content": `<style>.a0_gwrbmm {
  d: path("M4 8v12h10m6-8.874V8M4 8l2-4h12l2 4M4 8h16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.phl1oub2d {
  stroke-opacity: 0.4;
  d: path("M18 15v3m0 3h.01");
}
</style><g class="nrj6p8qat"><path class="phl1oub2d"/><path class="a0_gwrbmm"/></g>`,
		"fallback": "coolicons:package-warning-corner-duocolor-sharp",
	});
}

export default Component;
