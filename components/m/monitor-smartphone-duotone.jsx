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
		"content": `<style>.aybluabwn {
  fill: currentColor;
  d: path("M18 9L20 9C21.6569 9 23 10.3431 23 12L23 20C23 21.6569 21.6569 23 20 23L18 23C16.3431 23 15 21.6569 15 20L15 12C15 10.3431 16.3431 9 18 9Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s5fbwdblh {
  stroke-opacity: 0.4;
  d: path("M12 14L5 14C3.3431 14 2 12.6569 2 11L2 5C2 3.3431 3.3431 2 5 2L15 2C16.6569 2 18 3.3431 18 5L18 6M10 14L10 18M8 18L12 18");
}
</style><g class="nrj6p8qat"><path class="s5fbwdblh"/><path class="aybluabwn"/></g>`,
		"fallback": "keyline-icons:monitor-smartphone-duotone",
	});
}

export default Component;
