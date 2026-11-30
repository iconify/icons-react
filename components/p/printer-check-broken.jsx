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
		"content": `<style>.aefv5mb1y {
  d: path("M22.0001 12C22.0001 13.479 22.0001 14.5713 21.8745 15.4025");
}

.d-_9ozzdm {
  d: path("M21.7487 8C21.6186 7.5406 21.4211 7.1785 21.1213 6.8787C20.2426 6 18.8284 6 16 6H8C5.1716 6 3.7574 6 2.8787 6.8787C2 7.7574 2 9.1716 2 12C2 14.8284 2 16.2426 2.8787 17.1213C3.52 17.7626 4.4466 17.9359 6 17.9827H6.0168");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.lajb3obca {
  d: path("M17 10H17.0001");
}

.mxcs09bnz {
  d: path("M6 15V16C6 18.8284 6 20.2426 6.8787 21.1213C7.52 21.7626 8.4466 21.9359 10 21.9827");
}

.pdjpsbb4h {
  d: path("M19 14H5");
}

.psk1yp1bz {
  d: path("M15 16.5H9");
}

.rbuujvbqn {
  d: path("M17.9825 6C17.9357 4.4466 17.7624 3.52 17.1211 2.8787C16.2424 2 14.8282 2 11.9998 2C9.17139 2 7.75719 2 6.87849 2.8787C6.23719 3.52 6.06389 4.4466 6.01709 6");
}

.t_5y4obvs {
  d: path("M17.5 20.35L19.1 21.95L22 18.55");
}

.tlsoow8qq {
  d: path("M9 10H6");
}

.tme7jpfqz {
  d: path("M18.0001 15V16C18.0001 16.4473 18.0001 16.8593 17.9966 17.2394");
}

.zd0f8hb5r {
  d: path("M13 19H9");
}
</style><g class="hntgybcog"><path class="tlsoow8qq"/><path class="pdjpsbb4h"/><path class="psk1yp1bz"/><path class="zd0f8hb5r"/><path class="aefv5mb1y"/><path class="d-_9ozzdm"/><path class="rbuujvbqn"/><path class="tme7jpfqz"/><path class="mxcs09bnz"/><path class="lajb3obca"/><path class="t_5y4obvs"/></g>`,
		"fallback": "solar:printer-check-broken",
	});
}

export default Component;
