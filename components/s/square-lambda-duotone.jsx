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
		"content": `<style>.bwnpao7ft {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6C2 3.7909 3.7909 2 6 2L18 2C20.2091 2 22 3.7909 22 6L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 6Z");
  stroke: none;
}

.grcfkdbkd {
  d: path("M8.1111 8.3889C8.1111 7.6218 8.7329 7 9.5 7C10.1304 7 10.6818 7.4247 10.8428 8.0342L12.6789 14.9861C13.0868 16.5303 15.2233 16.6719 15.8314 15.1951L15.8889 15.0556M11.7435 11.4444L8.1111 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="bwnpao7ft"/><path class="grcfkdbkd"/></g>`,
		"fallback": "keyline-icons:square-lambda-duotone",
	});
}

export default Component;
