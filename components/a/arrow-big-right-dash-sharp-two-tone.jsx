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
		"content": `<style>.bwbyjhhxn {
  d: path("M22 12L14 20L14 16L6 16L6 8L14 8L14 4ZM2 7L2 17");
}

.ey8xhgbxi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13.6172 3.07614C13.9909 2.92136 14.421 3.00694 14.707 3.29294L22.707 11.2929C23.0975 11.6835 23.0975 12.3165 22.707 12.707L14.707 20.707C14.421 20.993 13.9909 21.0786 13.6172 20.9238C13.2436 20.769 13 20.4044 13 20L13 17L6 17C5.44772 17 5.00002 16.5522 5 16L5 7.99997C5 7.44769 5.44772 6.99997 6 6.99997L13 6.99997L13 3.99997C13 3.59556 13.2436 3.23096 13.6172 3.07614Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="ey8xhgbxi"/><path class="bwbyjhhxn"/></g>`,
		"fallback": "keyline-icons:arrow-big-right-dash-sharp-two-tone",
	});
}

export default Component;
