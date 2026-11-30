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
		"content": `<style>.aq834g8vc {
  d: path("M15.051 21.9187C14.2691 22 13.2792 22 12 22C9.1716 22 7.7574 22 6.8787 21.1213C6 20.2426 6 18.8284 6 16V14");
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

.pdjpsbb4h {
  d: path("M19 14H5");
}

.psk1yp1bz {
  d: path("M15 16.5H9");
}

.sob-e3clx {
  d: path("M22 18.2L18.2 22");
}

.tlsoow8qq {
  d: path("M9 10H6");
}

.tul-a5bjz {
  d: path("M21.9187 15.051C22 14.2691 22 13.2792 22 12C22 9.1716 22 7.7574 21.1213 6.8787C20.2426 6 18.8284 6 16 6H8C5.1716 6 3.7574 6 2.8787 6.8787C2 7.7574 2 9.1716 2 12C2 14.8284 2 16.2426 2.8787 17.1213C3.52 17.7626 4.4466 17.9359 6 17.9827H6.0168");
}

.u0zvcjc5q {
  d: path("M17.9827 6C17.9359 4.4466 17.7626 3.52 17.1213 2.8787C16.2426 2 14.8284 2 12 2C9.17163 2 7.75743 2 6.87873 2.8787C6.23743 3.52 6.06413 4.4466 6.01733 6");
}

.vtywmub1e {
  d: path("M18.2 18.2L22 22");
}

.zd0f8hb5r {
  d: path("M13 19H9");
}
</style><g class="hntgybcog"><path class="tlsoow8qq"/><path class="pdjpsbb4h"/><path class="u0zvcjc5q"/><path class="aq834g8vc"/><path class="psk1yp1bz"/><path class="zd0f8hb5r"/><path class="lajb3obca"/><path class="tul-a5bjz"/><path class="vtywmub1e"/><path class="sob-e3clx"/></g>`,
		"fallback": "solar:printer-x-linear",
	});
}

export default Component;
