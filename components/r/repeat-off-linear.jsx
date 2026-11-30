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

.gd0crfbnw {
  d: path("M9.5 19.0001H9.0003C5.1343 19.0001 2 15.8661 2 12.0001C2 9.29438 3.5351 6.94718 5.7819 5.78198");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kwhwosb-t {
  d: path("M15 20.9999L13 18.9999H15C16.1603 18.9999 17.2546 18.7176 18.2181 18.218");
}

.kzzw57bar {
  d: path("M8.47461 5.0194C8.64791 5.0065 8.82301 5 8.99961 5H10.9996L8.99961 3");
}

.ocde3pb2o {
  d: path("M20.1723 16.7167C21.3076 15.4725 22 13.8171 22 12C22 8.134 18.866 5 15 5H14.5");
}
</style><g class="hntgybcog"><path class="gd0crfbnw"/><path class="kzzw57bar"/><path class="kwhwosb-t"/><path class="ocde3pb2o"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:repeat-off-linear",
	});
}

export default Component;
