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
		"content": `<style>.hq4-fabcj {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 7L12 12L7 17L2 12ZM12 12L23 12");
}
</style><path class="hq4-fabcj"/>`,
		"fallback": "keyline-icons:line-diamond-left-horizontal-sharp",
	});
}

export default Component;
