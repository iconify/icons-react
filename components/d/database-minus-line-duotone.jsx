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

.leb6ew4lq {
  d: path("M4 6V18C4 20.2091 7.5817 22 12 22C12.3918 22 12.777 21.9859 13.1537 21.9587M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6M4 6C4 3.7909 7.5817 2 12 2C16.4183 2 20 3.7909 20 6M20 6V17.1M20 12C20 14.2091 16.4183 16 12 16C7.5817 16 4 14.2091 4 12");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.rvuaaubrl {
  d: path("M15.7998 20.25H19.9998");
}
</style><g class="hntgybcog"><path class="leb6ew4lq"/><path class="rvuaaubrl"/></g>`,
		"fallback": "solar:database-minus-line-duotone",
	});
}

export default Component;
