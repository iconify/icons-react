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
		"content": `<style>.d3yo3ob7l {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 10L22 10L22 22L10 22L10 10ZM10 4L22 4M4 10L4 22M1 10L7 10M1 22L7 22M10 1L10 7M22 1L22 7");
}
</style><path class="d3yo3ob7l"/>`,
		"fallback": "keyline-icons:dimensions-sharp",
	});
}

export default Component;
