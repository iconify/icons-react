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
		"content": `<style>.rg6njcbez {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 2L15 2L15 6L12 9L9 6ZM22 9L22 15L18 15L15 12L18 9ZM15 22L9 22L9 18L12 15L15 18ZM2 15L2 9L6 9L9 12L6 15Z");
}
</style><path class="rg6njcbez"/>`,
		"fallback": "keyline-icons:gamepad-directional-sharp-duotone",
	});
}

export default Component;
