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
		"content": `<style>.fj91_qyos {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 18V9h11l4 4h3v5h-2a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732H9a1.999 1.999 0 0 0-3-1.732c-.619.357-1 1.017-1 1.732Z");
}

.ft5dv1b6b {
  fill: none;
}

.hfg_ivb2t {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0M4 9l6-6M7 3l6 6m-8 9H3V9h11l4 4h3v5h-2M9 18h6M3 13h15M9 9v4");
}
</style><g class="ft5dv1b6b"><path class="fj91_qyos"/><path class="hfg_ivb2t"/></g>`,
		"fallback": "coolicons:car-roof-tent-duotone-sharp",
	});
}

export default Component;
