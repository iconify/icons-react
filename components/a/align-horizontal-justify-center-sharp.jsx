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
		"content": `<style>.fdj180bwj {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6L8 6L8 18L3 18ZM12 1L12 23M16 6L21 6L21 18L16 18Z");
}
</style><path class="fdj180bwj"/>`,
		"fallback": "keyline-icons:align-horizontal-justify-center-sharp",
	});
}

export default Component;
