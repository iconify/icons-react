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
		"content": `<style>.k1y71n0im {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H4V5h16v6.126M4 9h16M8 3v2m8-2v2m2 10v3m0 3h.01");
}
</style><path class="k1y71n0im"/>`,
		"fallback": "coolicons:calendar-warning-corner-sharp",
	});
}

export default Component;
