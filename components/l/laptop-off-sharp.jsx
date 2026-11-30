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
		"content": `<style>.i3u371b3t {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 16L4 4M20 20L2 20L2 16L16 16M8.6569 4L20 4L20 15.3431M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="i3u371b3t"/>`,
		"fallback": "keyline-icons:laptop-off-sharp",
	});
}

export default Component;
