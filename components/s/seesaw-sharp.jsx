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
		"content": `<style>.q4i42_9ip {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1.2873 11.3854L2 11.1716L22 5.1716L22.7117 4.9581M12 8.1716L18 19L6 19Z");
}
</style><path class="q4i42_9ip"/>`,
		"fallback": "keyline-icons:seesaw-sharp",
	});
}

export default Component;
