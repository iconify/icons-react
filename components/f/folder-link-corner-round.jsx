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
		"content": `<style>.ng2c3tofk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.071 20H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5l2 2h5a4 4 0 0 1 4 4v1.291M15 21a3 3 0 0 1 0-6m3 0a3 3 0 0 1 0 6m-3-3h3");
}
</style><path class="ng2c3tofk"/>`,
		"fallback": "coolicons:folder-link-corner-round",
	});
}

export default Component;
