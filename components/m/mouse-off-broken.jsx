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

.c-1rnzubo {
  d: path("M7.2832 3.8277C8.5274 2.6924 10.1828 2 11.9999 2C15.8659 2 18.9999 5.134 18.9999 9V11");
}

.gbst-ynhc {
  d: path("M10.9175 7.4618C11.1905 7.1772 11.5746 7 12.0001 7C12.8285 7 13.5001 7.6716 13.5001 8.5V10.0444");
}

.glahfmzew {
  d: path("M12 2V7");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.q-whgdcpr {
  d: path("M18.9999 15C18.9999 15.1766 18.9934 15.3517 18.9805 15.525");
}

.rydxp561f {
  d: path("M12 12C11.1716 12 10.5 11.3284 10.5 10.5");
}

.ztyb5jb5g {
  d: path("M18.2181 18.2182C17.0529 20.465 14.7057 22.0001 12 22.0001C8.134 22.0001 5 18.8661 5 15.0001V9.00008C5 7.83978 5.2823 6.74548 5.7819 5.78198");
}
</style><g class="hntgybcog"><path class="q-whgdcpr"/><path class="ztyb5jb5g"/><path class="c-1rnzubo"/><path class="rydxp561f"/><path class="gbst-ynhc"/><path class="glahfmzew"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:mouse-off-broken",
	});
}

export default Component;
