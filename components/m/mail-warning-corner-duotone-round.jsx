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

.qchgyab1m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.535M4 7l3 3c.64.64 1.72 1 3 1h4c1.28 0 2.36-.36 3-1l3-3m-2 8v3m0 3h.01");
}

.qoad0ti6u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 15V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.535h-1A3.96 3.96 0 0 0 18.208 11h-.414A3.986 3.986 0 0 0 14 15v4H7a4 4 0 0 1-4-4");
}
</style><g class="ft5dv1b6b"><path class="qoad0ti6u"/><path class="qchgyab1m"/></g>`,
		"fallback": "coolicons:mail-warning-corner-duotone-round",
	});
}

export default Component;
