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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.myevv5yfg {
  d: path("M12 3L17.75 5.7569L17.75 12.1261L12 14.883L6.25 12.1261L6.25 5.7569ZM6.25 5.7569L12 8.6319L17.75 5.7569M12 8.6319L12 14.883M1.7264 16.5766C4.3031 19.3004 7.8559 20.8894 11.6039 20.9945C15.3518 21.0995 18.988 19.7119 21.7132 17.1367M16.8579 16.8579L22 16.8579L22 22");
}

.v1dz86bvy {
  fill: currentColor;
  d: path("M6.25 5.7569L12 8.6319L17.75 5.7569L17.75 12.1261L12 14.883L6.25 12.1261Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v1dz86bvy"/><path class="myevv5yfg"/></g>`,
		"fallback": "keyline-icons:box-rotate-right-sharp-fill",
	});
}

export default Component;
