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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.id2_s5bxc {
  d: path("M12.8715 12.8714C12.5957 12.955 12.3031 12.9999 12 12.9999C10.3431 12.9999 9 11.6568 9 9.99992C9 9.69682 9.0449 9.40422 9.1285 9.12842M10.7344 7.2791C11.1189 7.1 11.5476 7 11.9997 7C13.6566 7 14.9997 8.3431 14.9997 10C14.9997 10.4521 14.8997 10.8808 14.7206 11.2653M5.4317 5.43164C4.5292 6.72684 4 8.30164 4 9.99994C4 14.4182 7.5817 17.9999 12 17.9999M12 17.9999C13.6983 17.9999 15.2731 17.4707 16.5683 16.5682M12 17.9999V22M18.3374 14.8823C19.3796 13.5315 19.9995 11.8381 19.9995 10C19.9995 5.5817 16.4178 2 11.9995 2C10.1614 2 8.46809 2.6199 7.11719 3.6621M12 22H16M12 22H8");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.vn8umhbvh {
  d: path("M12 4.50098H12.0001");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="vn8umhbvh"/><path class="id2_s5bxc"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:webcam-off-line-duotone",
	});
}

export default Component;
