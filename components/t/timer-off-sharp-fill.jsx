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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ncq07_b_i {
  d: path("M8 2L16 2M12 2L12 6M17.6569 8.3431L19.2929 6.7071M1.7071 1.7071L22.2929 22.2929");
}

.z20-y7bgr {
  fill: currentColor;
  d: path("M19.2854 19.2854C17.6495 21.5365 14.9957 23 12 23C7.0294 23 3 18.9706 3 14C3 11.0043 4.4635 8.3505 6.7146 6.7146ZM9.1269 5.4683C10.0292 5.1646 10.9954 5 12 5C16.9706 5 21 9.0294 21 14C21 15.0046 20.8354 15.9708 20.5317 16.8731Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="z20-y7bgr"/><path class="ncq07_b_i"/></g>`,
		"fallback": "keyline-icons:timer-off-sharp-fill",
	});
}

export default Component;
