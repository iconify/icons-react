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
		"content": `<style>.ahbng_l6a {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M3 9h18M7 15h4m4 3l2 2l4-4");
}

.ft5dv1b6b {
  fill: none;
}

.qnou_ebba {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v3c-.191 0-.383 0-.571.036l-.019.003a4 4 0 0 0-2.242 1.129l-.812.812a1 1 0 0 1-1.036.237A4.007 4.007 0 0 0 11.122 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="qnou_ebba"/><path class="ahbng_l6a"/></g>`,
		"fallback": "coolicons:credit-card-check-corner-duotone-round",
	});
}

export default Component;
