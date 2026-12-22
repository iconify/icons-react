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
		"content": `<style>.et8i0lblv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 4a3 3 0 0 1 2.999 2.93A3.005 3.005 0 0 1 18.136 10H6a3 3 0 1 1 0-6Zm-6.832 11.168A4 4 0 0 0 10 18v2H6a3 3 0 1 1 0-6h5.344v1ZM14 18l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.ft5dv1b6b {
  fill: none;
}

.kezrh3nfu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm-2 16H6a3 3 0 1 1 0-6h5.344M7 7zm0 10zm7 4v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="et8i0lblv"/><path class="kezrh3nfu"/></g>`,
		"fallback": "coolicons:server-edit-corner-duotone-round",
	});
}

export default Component;
