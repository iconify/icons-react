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
		"content": `<style>.dcpgs8aqc {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 20L15.5351 20C16.2267 21.1956 17.5194 22 19 22C21.2092 22 23 20.2092 23 18L23 13C23 12.1775 22.6631 11.4204 22.1213 10.8787C21.5796 10.3369 20.8225 10 20 10L14 10C12.9014 10 11.8943 10.4488 11.1716 11.1716C10.4488 11.8943 10 12.9014 10 14L10 17C10 17.8225 10.3369 18.5796 10.8787 19.1213C11.4204 19.6631 12.1775 20 13 20ZM21 18C21 19.1046 20.1046 20 19 20C17.8954 20 17 19.1046 17 18C17 16.8954 17.8954 16 19 16C20.1046 16 21 16.8954 21 18Z");
  stroke: none;
}

.gkkx1jsie {
  d: path("M2 21L7 21M4.5 21L8.5 6C8.9177 4.4335 9.9551 3 11.5 3C13.433 3 15 4.567 15 6.5C15 8.0139 14.8323 9.5231 14.5 11");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="dcpgs8aqc"/><path class="gkkx1jsie"/></g>`,
		"fallback": "keyline-icons:vacuum-fill",
	});
}

export default Component;
