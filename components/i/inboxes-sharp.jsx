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
		"content": `<style>.l16djtbcl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 9l2-6h14l2 6v12H3zm0 0h5l2 2h4l2-2h5M3 15h5l2 2h4l2-2h5");
}
</style><path class="l16djtbcl"/>`,
		"fallback": "coolicons:inboxes-sharp",
	});
}

export default Component;
