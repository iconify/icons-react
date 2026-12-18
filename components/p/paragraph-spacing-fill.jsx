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
		"content": `<style>.n245o5bmx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3L21 3M13 7L17 7M13 17L21 17M13 21L17 21M6 3L6 21M3 6L6 3L9 6M3 18L6 21L9 18");
}
</style><path class="n245o5bmx"/>`,
		"fallback": "keyline-icons:paragraph-spacing-fill",
	});
}

export default Component;
