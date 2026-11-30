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
		"content": `<style>.bjjmov-9m {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 1L3 23M7 4L12 4L12 20L7 20ZM16 8L21 8L21 16L16 16Z");
}
</style><path class="bjjmov-9m"/>`,
		"fallback": "keyline-icons:align-horizontal-justify-start-sharp",
	});
}

export default Component;
