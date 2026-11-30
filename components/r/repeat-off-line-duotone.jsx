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

.by0c7nnvb {
  d: path("M9.5 19H9.0003C5.1343 19 2 15.866 2 12C2 9.29429 3.5351 6.94709 5.7819 5.78189M8.47461 5.0194C8.64791 5.0065 8.82301 5 8.99961 5H10.9996L8.99961 3M15 21L13 19H15C16.1603 19 17.2546 18.7177 18.2181 18.2181M20.1723 16.7167C21.3076 15.4725 22 13.8171 22 12C22 8.134 18.866 5 15 5H14.5");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}
</style><g class="hntgybcog"><path class="by0c7nnvb"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:repeat-off-line-duotone",
	});
}

export default Component;
