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
		"content": `<style>.gzuo57sue {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 7L2 3L18 3L18 7M10 3L10 21M5 21L15 21M19 13L19 21M15 17L23 17");
}
</style><path class="gzuo57sue"/>`,
		"fallback": "keyline-icons:type-plus-sharp-fill",
	});
}

export default Component;
