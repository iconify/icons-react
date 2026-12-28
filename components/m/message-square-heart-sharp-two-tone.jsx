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
		"content": `<style>.cqom7uzef {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2C21.5523 2 22 2.4477 22 3L22 17C22 17.5523 21.5523 18 21 18L7.4142 18L3.7071 21.7071C3.5196 21.8946 3.2652 22 3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2Z");
  stroke: none;
}

.e365ksb6o {
  d: path("M3 3L21 3L21 17L7 17L3 21L3 3ZM12 13C10.4357 11.7011 8.5714 10.5834 8.5714 8.9167C8.5714 7.8581 9.4924 7 10.6286 7C11.1429 7 11.6031 7.182 12 7.5C12.3969 7.182 12.8571 7 13.3714 7C14.5076 7 15.4286 7.8581 15.4286 8.9167C15.4286 10.5834 13.5643 11.7011 12 13Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path class="cqom7uzef"/><path class="e365ksb6o"/></g>`,
		"fallback": "keyline-icons:message-square-heart-sharp-two-tone",
	});
}

export default Component;
