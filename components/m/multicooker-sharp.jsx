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
		"content": `<style>.cqg11lb9e {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 5V3H14V5M4 9C4 6.7909 7.5817 5 12 5C16.4183 5 20 6.7909 20 9M1 9H23M3 9V21H21V9M9 13L15 13L15 17L9 17L9 13Z");
}
</style><path class="cqg11lb9e"/>`,
		"fallback": "keyline-icons:multicooker-sharp",
	});
}

export default Component;
