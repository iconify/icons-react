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
		"content": `<style>.cuxgmscne {
  fill: currentColor;
  d: path("M4 2L9 2C10.1046 2 11 2.8954 11 4L11 11C11 12.1046 10.1046 13 9 13L4 13C2.8954 13 2 12.1046 2 11L2 4C2 2.8954 2.8954 2 4 2ZM4 15L9 15C10.1046 15 11 15.8954 11 17L11 20C11 21.1046 10.1046 22 9 22L4 22C2.8954 22 2 21.1046 2 20L2 17C2 15.8954 2.8954 15 4 15ZM15 11L20 11C21.1046 11 22 11.8954 22 13L22 20C22 21.1046 21.1046 22 20 22L15 22C13.8954 22 13 21.1046 13 20L13 13C13 11.8954 13.8954 11 15 11Z");
  stroke: none;
}

.gw-mdu95y {
  d: path("M17.5 3L17.5 8M15 5.5L20 5.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cuxgmscne"/><path class="gw-mdu95y"/></g>`,
		"fallback": "keyline-icons:layout-dashboard-plus-fill",
	});
}

export default Component;
