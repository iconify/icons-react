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

.gu87kmq8i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.168 13.168l-.812.812a1 1 0 0 1-1.036.237A4.007 4.007 0 0 0 11.122 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3c-.191 0-.383 0-.571.036l-.019.003a4 4 0 0 0-2.242 1.129");
}

.qtoqx3bga {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3M4 7l3 3c.64.64 1.72 1 3 1h4c1.28 0 2.36-.36 3-1l3-3m-5 11l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="gu87kmq8i"/><path class="qtoqx3bga"/></g>`,
		"fallback": "coolicons:mail-check-corner-duotone-round",
	});
}

export default Component;
