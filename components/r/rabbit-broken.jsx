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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.oek2tyuvs {
  d: path("M6.3908 19.7598C7.7241 20.8614 9.6816 21.5 12 21.5C16.4 21.5 19.5 19.2 19.5 15.8C19.5 14 18.8 12.4 17.4 11.2C18.6 6.6 18.4 2.5 16.6 2.5C14.8 2.5 14.1 6.8 13.8 10.2C13.2 10 12.6 9.9 12 9.9C11.4 9.9 10.8 10 10.2 10.2C9.9 6.8 9.2 2.5 7.4 2.5C5.6 2.5 5.4 6.6 6.6 11.2C5.2 12.4 4.5 14 4.5 15.8C4.5 16.1215 4.5277 16.4331 4.5816 16.7339");
}

.q967r6e0j {
  d: path("M15 14.5H15.0001");
}

.qp_03n11c {
  d: path("M9 14.5H9.0001");
}

.tlvl5acch {
  d: path("M11.9996 17.2V18.3M11.9996 18.3C11.9996 18.9 11.3996 19.4 10.6996 19.4C10.1996 19.4 9.79961 19.2 9.59961 18.9M11.9996 18.3C11.9996 18.9 12.5996 19.4 13.2996 19.4C13.7996 19.4 14.1996 19.2 14.3996 18.9");
}

.vcabqbc1b {
  d: path("M11.0996 16.4L11.9996 17.2L12.8996 16.4");
}
</style><g class="hntgybcog"><path class="oek2tyuvs"/><path class="vcabqbc1b"/><path class="tlvl5acch"/><path class="qp_03n11c"/><path class="q967r6e0j"/></g>`,
		"fallback": "solar:rabbit-broken",
	});
}

export default Component;
