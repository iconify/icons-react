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

.pr-jkkn2p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 10a2.003 2.003 0 0 1 2 2v3a2.003 2.003 0 0 1-2 2H5a2.003 2.003 0 0 1-2-2v-3a2.003 2.003 0 0 1 2-2Zm14.414.586c.378.378.589.88.586 1.414v3a2.003 2.003 0 0 1-2 2h-1a2.003 2.003 0 0 1-2-2Z");
}

.w4esn-llq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10a7 7 0 0 1 13.218-3.218M3 12a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm17.414-1.414c.362.362.586.862.586 1.414v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2m5 0v2a4 4 0 0 1-4 4h-4M3 22L22 3");
}
</style><g class="ft5dv1b6b"><path class="pr-jkkn2p"/><path class="w4esn-llq"/></g>`,
		"fallback": "coolicons:headset-off-duotone-round",
	});
}

export default Component;
