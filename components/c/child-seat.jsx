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
		"content": `<style>.mxddifdco {
  d: path("M4 14C2.8954 14 2 14.8954 2 16L2 19C2 20.6569 3.3431 22 5 22L19 22C20.6569 22 22 20.6569 22 19L22 16C22 14.8954 21.1046 14 20 14C18.8954 14 18 14.8954 18 16L18 16.5C18 16.7761 17.7761 17 17.5 17L6.5 17C6.2239 17 6 16.7761 6 16.5L6 16C6 14.8954 5.1046 14 4 14M8.6 6.2L12 11.5L15.4 6.2M12 11.5L12 17M5 14.268L5 12.8C5 11.1909 3.4 10.0091 3.4 8.4L3.4 6C3.4 3.7909 5.1909 2 7.4 2L16.6 2C18.8091 2 20.6 3.7909 20.6 6L20.6 8.4C20.6 10.0091 19 11.1909 19 12.8L19 14.268");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v85q8rbxc {
  fill: currentColor;
  d: path("M13.5 11.5C13.5 12.3285 12.8285 13 12 13C11.1715 13 10.5 12.3285 10.5 11.5C10.5 10.6715 11.1715 10 12 10C12.8285 10 13.5 10.6715 13.5 11.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="mxddifdco"/><path class="v85q8rbxc"/></g>`,
		"fallback": "keyline-icons:child-seat",
	});
}

export default Component;
