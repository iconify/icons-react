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
		"content": `<style>.o65hg_bas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 19H3V5h18v6.535M3 5l6 6h6l6-6m-3 10v3m0 3h.01");
}
</style><path class="o65hg_bas"/>`,
		"fallback": "coolicons:mail-warning-corner-sharp",
	});
}

export default Component;
