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
		"content": `<style>.asbnqmbgu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m17.948 9.974l-.221.026c-.244 0-.487.035-.727.076l-.046.006l-.057.014a6.01 6.01 0 0 0-4.751 4.557a1 1 0 0 1-.17.369A4.97 4.97 0 0 0 11 18v1H7A5 5 0 0 1 7 9c1.911-6.689 10.213-6.073 10.948.974");
}

.ft5dv1b6b {
  fill: none;
}

.yzg_4shkv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7A5 5 0 0 1 7 9c1.911-6.688 10.213-6.073 10.948.974M15 18a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Zm1-1v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="asbnqmbgu"/><path class="yzg_4shkv"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-duotone",
	});
}

export default Component;
