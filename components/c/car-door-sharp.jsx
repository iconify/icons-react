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
		"content": `<style>.e9xahwfxn {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 21L2 11L3.8 3L11.4 3L22 11.6L22 21L2 21ZM2 11L21.26 11M5 15L10 15");
}
</style><path class="e9xahwfxn"/>`,
		"fallback": "keyline-icons:car-door-sharp",
	});
}

export default Component;
