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
		"content": `<style>.ag47tsb_a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H3V5h18v4.017M3 9h18M7 15h4m3 6v-3l4-4l3 3l-4 4Z");
}
</style><path class="ag47tsb_a"/>`,
		"fallback": "coolicons:credit-card-edit-corner-sharp",
	});
}

export default Component;
