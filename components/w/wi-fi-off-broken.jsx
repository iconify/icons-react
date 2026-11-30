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

.jbpkunb3t {
  d: path("M12.0176 19.4644H12.0177");
}

.rfpykjbwp {
  d: path("M8.66699 15.893C9.21039 15.3065 9.85349 14.8931 10.5374 14.6528");
}

.tqqhofbcp {
  d: path("M2 8.69689C2.7892 7.84509 3.6485 7.11499 4.5578 6.50659");
}

.v0xhaybnw {
  d: path("M5.33301 12.2951C6.56801 10.9621 8.06031 10.0763 9.63741 9.63745");
}

.v3-k5hhjl {
  d: path("M13.376 14.6233C14.0924 14.8584 14.7672 15.2817 15.3337 15.8932");
}

.vfv8h-bjm {
  d: path("M8.53711 4.68847C13.2031 3.42167 18.3509 4.75778 22.0004 8.69688");
}

.z2-7z3bev {
  d: path("M16.6309 10.624C17.3596 11.0681 18.0452 11.625 18.6659 12.2949");
}
</style><g class="hntgybcog"><path class="rfpykjbwp"/><path class="v3-k5hhjl"/><path class="v0xhaybnw"/><path class="z2-7z3bev"/><path class="tqqhofbcp"/><path class="vfv8h-bjm"/><path class="jbpkunb3t"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:wi-fi-off-broken",
	});
}

export default Component;
