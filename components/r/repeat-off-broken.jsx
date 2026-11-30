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

.jqiwmikbo {
  d: path("M9.49911 19H8.99941C6.62061 19 4.51891 17.8135 3.25391 16");
}

.kwhwosb-t {
  d: path("M15 20.9999L13 18.9999H15C16.1603 18.9999 17.2546 18.7176 18.2181 18.218");
}

.mss2utbsz {
  d: path("M20.1719 16.7167C21.3072 15.4725 21.9996 13.8171 21.9996 12");
}

.nyo4xtb7p {
  d: path("M8.99961 3L10.9996 5H8.99961C8.82301 5 8.64791 5.0065 8.47461 5.0194");
}

.v4gtoum6a {
  d: path("M5.7819 5.78198C3.5351 6.94718 2 9.29438 2 12.0001");
}

.z98v1tb_x {
  d: path("M14.5 5H15C17.3787 5 19.4804 6.1865 20.7453 8");
}
</style><g class="hntgybcog"><path class="jqiwmikbo"/><path class="nyo4xtb7p"/><path class="v4gtoum6a"/><path class="kwhwosb-t"/><path class="mss2utbsz"/><path class="z98v1tb_x"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:repeat-off-broken",
	});
}

export default Component;
