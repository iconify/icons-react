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

.pyl_4jbdv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Zm0 1h16M9 13l3 3l3-3");
}

.x3mn-uj0u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 9V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1Z");
}
</style><g class="ft5dv1b6b"><path class="x3mn-uj0u"/><path class="pyl_4jbdv"/></g>`,
		"fallback": "coolicons:panel-top-open-duotone-round",
	});
}

export default Component;
