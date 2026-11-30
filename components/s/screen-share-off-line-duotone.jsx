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

.gyzgu0b-i {
  d: path("M8 8V16C8 18.8284 8 20.2426 8.8787 21.1213C9.7574 22 11.1716 22 14 22H15C17.8284 22 19.2426 22 20.1213 21.1213C20.2923 20.9503 20.43 20.759 20.541 20.541M20.9929 17.5373C21 17.077 21 16.5669 21 16V8C21 5.1716 21 3.7574 20.1213 2.8787C19.2426 2 17.8284 2 15 2H14C11.1716 2 9.7574 2 8.8787 2.8787C8.4479 3.3095 8.2283 3.869 8.1164 4.6608M14.5 16V14.5M14.5 11.0444V8M17 10.5L14.5 8L12.9778 9.5222M4.7001 4.70007C4.3014 4.80837 3.9893 4.97517 3.7322 5.23217C3 5.96447 3 7.14297 3 9.49997V14.5C3 16.857 3 18.0355 3.7322 18.7678C4.4645 19.5 5.643 19.5 8 19.5H8.1411M8.14058 4.5H7.95508");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}
</style><g class="hntgybcog"><path class="gyzgu0b-i"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:screen-share-off-line-duotone",
	});
}

export default Component;
