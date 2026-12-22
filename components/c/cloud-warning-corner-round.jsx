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
		"content": `<style>.spnzvfbys {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2m0 4v3m0 3h.01");
}
</style><path class="spnzvfbys"/>`,
		"fallback": "coolicons:cloud-warning-corner-round",
	});
}

export default Component;
