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
		"content": `<style>.qwyz1ebdv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 20H3V4h18v6.535M3 8h18m-7 13v-3l4-4l3 3l-4 4Z");
}
</style><path class="qwyz1ebdv"/>`,
		"fallback": "coolicons:window-edit-corner-sharp",
	});
}

export default Component;
