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
		"content": `<style>.nktsi1bvf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h6.535M19 11V5h-4M9 5V3h6v2M9 5v2h6V5m0 13h6m-3-3v6");
}
</style><path class="nktsi1bvf"/>`,
		"fallback": "coolicons:clipboard-plus-corner-sharp",
	});
}

export default Component;
