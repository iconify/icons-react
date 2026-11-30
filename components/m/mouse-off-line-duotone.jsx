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

.nxyjq0t1c {
  d: path("M18.2181 18.2181C17.0529 20.4649 14.7057 22 12 22C8.134 22 5 18.866 5 15V9C5 7.8397 5.2823 6.7454 5.7819 5.7819M7.2833 3.8277C8.5275 2.6924 10.1829 2 12 2M12 2C15.866 2 19 5.134 19 9V15C19 15.1766 18.9935 15.3517 18.9806 15.525M12 2L12 7M12 12C11.1716 12 10.5 11.3284 10.5 10.5M10.9174 7.4618C11.1904 7.1772 11.5745 7 12 7M12 7C12.8284 7 13.5 7.6716 13.5 8.5V10.0444");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="nxyjq0t1c"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:mouse-off-line-duotone",
	});
}

export default Component;
