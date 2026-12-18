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
		"content": `<style>.m6yg_dr6j {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 15L8 10L8 4L16 4L16 10L20 15M2 15L22 15L22 20L2 20L2 15Z");
}
</style><path class="m6yg_dr6j"/>`,
		"fallback": "keyline-icons:cooker-hood-sharp",
	});
}

export default Component;
