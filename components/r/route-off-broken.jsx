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

.b_ytpkb0n {
  d: path("M13 14L13.5 13.5");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.j1gmf7bwf {
  d: path("M9 14C9 13.0572 9 12.5858 9.2929 12.2929C9.5858 12 10.0572 12 11 12H12");
}

.jaf4egb_j {
  d: path("M7.88086 4.4253C9.57016 2.8084 10.6869 2 11.9998 2C13.1406 2 14.1332 2.6104 15.4821 3.8312");
}

.ms1720bij {
  d: path("M15.4617 12.0054L16.0007 11.5L13.334 9");
}

.plm_2pboa {
  d: path("M17.8575 17.8575L17.857 17.858C15.0959 20.619 13.7154 21.9996 11.9998 21.9996C10.2841 21.9996 8.9034 20.6189 6.142 17.8575L6.142 17.8575C3.3807 15.0962 2 13.7155 2 11.9998C2 10.2841 3.38062 8.90345 6.14176 6.14221L6.142 6.14197");
}

.s2f684bqg {
  d: path("M17.8574 6.14197C20.6188 8.90337 21.9995 10.2841 21.9995 11.9998C21.9995 13.3127 21.191 14.4293 19.5741 16.1186");
}

.wr416lenh {
  d: path("M15.9995 11.5H14.9551");
}
</style><g class="hntgybcog"><path class="s2f684bqg"/><path class="plm_2pboa"/><path class="jaf4egb_j"/><path class="j1gmf7bwf"/><path class="b_ytpkb0n"/><path class="ayo73pbzj"/><path class="ms1720bij"/><path class="wr416lenh"/></g>`,
		"fallback": "solar:route-off-broken",
	});
}

export default Component;
