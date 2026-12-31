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
		"content": `<style>.uuzm3nttb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m17 8l2.735 8.205A2.883 2.883 0 0 1 17 20H7a2.883 2.883 0 0 1-2.735-3.795L7 8m3 0L9 20m5-12l1 12M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 8h10");
}
</style><path class="uuzm3nttb"/>`,
		"fallback": "coolicons:skirt-round",
	});
}

export default Component;
