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
		"content": `<style>.yslsj2b1j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 4C5 3.4477 5.4477 3 6 3L18 3C18.5523 3 19 3.4477 19 4L19 8.8169C19 8.9351 18.9581 9.0495 18.8817 9.1398L12.3817 16.8229C12.182 17.059 11.818 17.059 11.6183 16.8229L5.1183 9.1398C5.0419 9.0495 5 8.9351 5 8.8169ZM5 9L19 9M3 21L21 21");
}
</style><path class="yslsj2b1j"/>`,
		"fallback": "keyline-icons:nozzle",
	});
}

export default Component;
