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
		"content": `<style>.da1vc6uyo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 6L2 5C2 3.8954 2.8954 3 4 3L16 3C17.1046 3 18 3.8954 18 5L18 6M10 3L10 21M6 21L14 21M19 14L19 20M16 17L22 17");
}
</style><path class="da1vc6uyo"/>`,
		"fallback": "keyline-icons:type-plus-fill",
	});
}

export default Component;
