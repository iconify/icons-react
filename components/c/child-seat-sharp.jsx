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

.thii7zboy {
  d: path("M4 14C2.8954 14 2 14.8954 2 16L2 22L22 22L22 16C22 14.8954 21.1046 14 20 14C18.8954 14 18 14.8954 18 16L18 17L6 17L6 16C6 14.8954 5.1046 14 4 14ZM8.305 5.74L12 11.5L15.695 5.74M12 11.5L12 17M5 14.268L5 12.8C5 11.1909 3.4 10.0091 3.4 8.4L3.4 2L20.6 2L20.6 8.4C20.6 10.0091 19 11.1909 19 12.8L19 14.268");
}

.v85q8rbxc {
  fill: currentColor;
  d: path("M13.5 11.5C13.5 12.3285 12.8285 13 12 13C11.1715 13 10.5 12.3285 10.5 11.5C10.5 10.6715 11.1715 10 12 10C12.8285 10 13.5 10.6715 13.5 11.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="thii7zboy"/><path class="v85q8rbxc"/></g>`,
		"fallback": "keyline-icons:child-seat-sharp",
	});
}

export default Component;
