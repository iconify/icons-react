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
		"content": `<style>.dtp71o00l {
  d: path("M12 7.4L12 2L19.4817 4.6L12 7.4M12 6.4C13.3301 10.4936 18.0658 11.6484 22 13.4C21.2808 15.5503 19.2674 17 17 17C14.8518 17 12.8998 15.7507 12 13.8C11.1002 15.7507 9.1482 17 7 17C4.7326 17 2.7192 15.5503 2 13.4C5.9342 11.6484 10.6699 10.4936 12 6.4ZM4 16.0633L4 22L20 22L20 16.0633M9.6 16.3475C9.434 18.2446 9.167 20.1314 8.8 22M14.4 16.3475C14.566 18.2446 14.833 20.1314 15.2 22");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v0ubadcps {
  fill: currentColor;
  d: path("M22 13.4C18.3591 11.779 14.0318 10.6691 12.3525 7.2681L19.4817 4.6L12 2L12 6.4C10.6699 10.4936 5.9342 11.6484 2 13.4C2.7192 15.5503 4.7326 17 7 17C9.1482 17 11.1002 15.7507 12 13.8C12.8998 15.7507 14.8518 17 17 17C19.2674 17 21.2808 15.5503 22 13.4Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="v0ubadcps"/><path class="dtp71o00l"/></g>`,
		"fallback": "keyline-icons:tent-circus-sharp-fill",
	});
}

export default Component;
