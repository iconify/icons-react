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

.f-sdaoblk {
  d: path("M4.5815 7C4.2065 7.9264 4 8.9391 4 10C4 14.4183 7.5817 18 12 18C13.6983 18 15.2731 17.4708 16.5683 16.5683");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kva043bzk {
  d: path("M16 22H8");
}

.m5w2ovbfh {
  d: path("M12 18.0029V21.9998");
}

.mt8l3kb4u {
  d: path("M10.7344 7.2791C11.1189 7.1 11.5476 7 11.9997 7C13.6566 7 14.9997 8.3431 14.9997 10C14.9997 10.4521 14.8997 10.8808 14.7206 11.2653");
}

.t_lulnbbx {
  d: path("M12.8715 12.8714C12.5957 12.955 12.3031 12.9999 12 12.9999C10.3431 12.9999 9 11.6568 9 9.99992C9 9.69682 9.0449 9.40422 9.1285 9.12842");
}

.v6by__nde {
  d: path("M12 4.50098H12.0001");
}

.wavsgyb7l {
  d: path("M18.3379 14.8823C19.3801 13.5315 20 11.8381 20 10C20 5.5817 16.4183 2 12 2C10.9391 2 9.9264 2.2065 9 2.5815");
}
</style><g class="hntgybcog"><path class="v6by__nde"/><path class="kva043bzk"/><path class="m5w2ovbfh"/><path class="t_lulnbbx"/><path class="mt8l3kb4u"/><path class="f-sdaoblk"/><path class="wavsgyb7l"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:webcam-off-broken",
	});
}

export default Component;
