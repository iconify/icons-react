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
		"content": `<style>.lu6i6tydz {
  d: path("M22 8L22 16");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xw3cwmb_z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.58576 3.58587C9.1577 3.01401 10.018 2.84267 10.7654 3.15228C11.5126 3.46196 11.9998 4.19117 11.9998 4.99993L11.9998 6.99993L16.9998 6.99993C18.1043 7.00004 18.9998 7.89544 18.9998 8.99993L18.9998 14.9999C18.9998 16.1044 18.1043 16.9998 16.9998 16.9999L11.9998 16.9999L11.9998 18.9999C11.9998 19.8087 11.5126 20.5379 10.7654 20.8476C10.018 21.1572 9.1577 20.9858 8.58576 20.414L1.58576 13.414C0.804751 12.633 0.804742 11.3669 1.58576 10.5859L8.58576 3.58587Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="xw3cwmb_z"/><path class="lu6i6tydz"/></g>`,
		"fallback": "keyline-icons:arrow-big-left-dash-duotone",
	});
}

export default Component;
