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
		"content": `<style>.plgjdzb0i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 19H3V5h18v6.535M3 9h18M7 15h4m7 0v3m0 3h.01");
}
</style><path class="plgjdzb0i"/>`,
		"fallback": "coolicons:credit-card-warning-corner-sharp",
	});
}

export default Component;
