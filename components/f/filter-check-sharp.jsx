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
		"content": `<style>.yug57r9az {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3L20 3L13 11.5001L13 19L9 21L9 11.5001L2 3ZM16.7071 15.7071L17 16L18.6667 17.6667L22 14.3333L22.2929 14.0404");
}
</style><path class="yug57r9az"/>`,
		"fallback": "keyline-icons:filter-check-sharp",
	});
}

export default Component;
