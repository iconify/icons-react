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
		"content": `<style>.vmcqknb8y {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15.7071 3.7071L22 10L17.8284 14.1716M22 10L14.6569 10M10 10L2 10L2 21M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="vmcqknb8y"/>`,
		"fallback": "keyline-icons:forward-off-sharp-two-tone",
	});
}

export default Component;
