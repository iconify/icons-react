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
		"content": `<style>.abohfkhwc {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M17 17L2 17L2 3L3 3M7.6569 3L22 3L22 17.3431M12 17L12 21M7 21L17 21M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="abohfkhwc"/>`,
		"fallback": "keyline-icons:monitor-2-off-sharp",
	});
}

export default Component;
