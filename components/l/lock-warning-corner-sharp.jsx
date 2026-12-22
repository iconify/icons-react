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
		"content": `<style>.j2ufsqbod {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H4V9h16v2.126M8 9V7a4 4 0 0 1 8 0v2m2 6v3m0 3h.01");
}
</style><path class="j2ufsqbod"/>`,
		"fallback": "coolicons:lock-warning-corner-sharp",
	});
}

export default Component;
