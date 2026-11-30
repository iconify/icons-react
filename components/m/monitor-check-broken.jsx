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
		"content": `<style>.bi_gdhbwq {
  d: path("M21.9827 13L15.9998 13M2.01709 13L11.9998 13");
}

.ekp08ikgf {
  d: path("M5 2.25201C4.2255 2.4206 3.64118 2.70197 3.17157 3.17157C2 4.34315 2 6.22876 2 10V11C2 13.8284 2 15.2426 2.87868 16.1213C3.75736 17 5.17157 17 8 17H16C18.8284 17 20.2426 17 21.1213 16.1213C22 15.2426 22 13.8284 22 11V10C22 6.22876 22 4.34315 20.8284 3.17157C19.6569 2 17.7712 2 14 2H10C9.65081 2 9.31779 2 9 2.00093");
}

.ipq1z-bjh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jt_thrbns {
  d: path("M12 17L12 22");
}

.kva043bzk {
  d: path("M16 22H8");
}

.td4xn7b0o {
  stroke-linejoin: round;
  d: path("M9.69922 7.60005L11.2992 9.20005L14.2992 5.80005");
}
</style><g class="ipq1z-bjh"><path class="ekp08ikgf"/><path class="kva043bzk"/><path class="jt_thrbns"/><path class="bi_gdhbwq"/><path class="td4xn7b0o"/></g>`,
		"fallback": "solar:monitor-check-broken",
	});
}

export default Component;
