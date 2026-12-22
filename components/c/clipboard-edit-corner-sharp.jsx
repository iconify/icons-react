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
		"content": `<style>.tmx0m2bmf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h5m9-11V5h-4M9 5V3h6v2M9 5v2h6V5m-1 16v-3l4-4l3 3l-4 4Z");
}
</style><path class="tmx0m2bmf"/>`,
		"fallback": "coolicons:clipboard-edit-corner-sharp",
	});
}

export default Component;
