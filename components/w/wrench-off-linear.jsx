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

.k2t4cwqmq {
  d: path("M10.2686 6.81344C10.4729 6.09434 10.8219 5.41334 11.3068 4.81584C12.481 3.36874 14.2981 2.60044 16.1543 2.76644C16.541 2.80114 16.8728 3.05644 17.0052 3.42134C17.1377 3.78644 17.0468 4.19504 16.7723 4.46954L14.9836 6.25814C14.2221 7.01984 14.2221 8.25444 14.9836 9.01604C15.7452 9.77744 16.9798 9.77744 17.7414 9.01604L19.53 7.22724C19.8046 6.95274 20.2132 6.86184 20.5782 6.99434C20.9432 7.12684 21.1985 7.45854 21.2331 7.84534C21.3991 9.70144 20.6309 11.5185 19.1838 12.6927C18.5862 13.1776 17.9052 13.5266 17.1861 13.7309");
}

.vmp0hcboa {
  d: path("M5.54395 18.4558H5.54405");
}

.y5amjiq6x {
  d: path("M13.6322 13.6322C13.1366 13.6459 12.3789 13.9544 11.5192 14.8141C10.5293 15.8041 11.3424 16.6172 10.3525 17.6072L7.52407 20.4356C6.43057 21.5291 4.65767 21.5291 3.56427 20.4356C2.47077 19.3422 2.47077 17.5693 3.56427 16.4758L6.39267 13.6474C7.38267 12.6575 8.19577 13.4706 9.18577 12.4807C10.0455 11.621 10.354 10.8633 10.3677 10.3677");
}
</style><g class="hntgybcog"><path class="k2t4cwqmq"/><path class="y5amjiq6x"/><path class="vmp0hcboa"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:wrench-off-linear",
	});
}

export default Component;
