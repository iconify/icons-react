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

.e6sbgcx0y {
  d: path("M16.6116 16.6118C15.3255 17.4997 13.7587 18.0136 12.0646 17.9999C7.64637 17.9643 4.03587 14.3538 4.00027 9.93557C3.98657 8.24157 4.50047 6.67467 5.38847 5.38867");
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

.msh1m8brp {
  d: path("M7.07422 3.61777C8.41552 2.58967 10.1012 1.98547 11.9362 2.00027C16.3544 2.03587 19.9649 5.64637 20.0005 10.0646C20.0153 11.8996 19.4111 13.5853 18.383 14.9266");
}

.mt8l3kb4u {
  d: path("M10.7344 7.2791C11.1189 7.1 11.5476 7 11.9997 7C13.6566 7 14.9997 8.3431 14.9997 10C14.9997 10.4521 14.8997 10.8808 14.7206 11.2653");
}

.qqmb7v6xw {
  d: path("M12 4.50049H12.0001");
}

.t_lulnbbx {
  d: path("M12.8715 12.8714C12.5957 12.955 12.3031 12.9999 12 12.9999C10.3431 12.9999 9 11.6568 9 9.99992C9 9.69682 9.0449 9.40422 9.1285 9.12842");
}
</style><g class="hntgybcog"><path class="qqmb7v6xw"/><path class="kva043bzk"/><path class="m5w2ovbfh"/><path class="t_lulnbbx"/><path class="mt8l3kb4u"/><path class="msh1m8brp"/><path class="e6sbgcx0y"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:webcam-off-linear",
	});
}

export default Component;
