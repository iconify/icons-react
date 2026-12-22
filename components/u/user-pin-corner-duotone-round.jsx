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

.ipo-g29ls {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8m8 18c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5m-5.458 0H3a6 6 0 0 1 7.052-5.908c-.266 2.07.385 4.169 1.49 5.908");
}

.z1kkfj9vh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 7.053-5.908M17 21c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}
</style><g class="ft5dv1b6b"><path class="ipo-g29ls"/><path class="z1kkfj9vh"/></g>`,
		"fallback": "coolicons:user-pin-corner-duotone-round",
	});
}

export default Component;
