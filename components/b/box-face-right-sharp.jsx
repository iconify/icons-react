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
		"content": `<style>.qe2pgcb3v {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M22 6.8477L12 12L12 22L22 17.1523ZM17.9501 4.8844L12 2L2 6.8477L2 17.1523L8.5638 20.3342M9.3332 10.626L2 6.8477");
}
</style><path class="qe2pgcb3v"/>`,
		"fallback": "keyline-icons:box-face-right-sharp",
	});
}

export default Component;
