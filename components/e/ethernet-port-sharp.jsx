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
		"content": `<style>.gjzhkn95z {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3L22 3L22 13L18 13L18 17L15 17L15 21L9 21L9 17L6 17L6 13L2 13ZM6 3L6 8M10 3L10 8M14 3L14 8M18 3L18 8");
}
</style><path class="gjzhkn95z"/>`,
		"fallback": "keyline-icons:ethernet-port-sharp",
	});
}

export default Component;
