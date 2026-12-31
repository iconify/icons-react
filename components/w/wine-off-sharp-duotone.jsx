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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ni41r6fvi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.5661 16.5661C15.89 16.85 15.1602 17 14.418 17L13.004 17L13.004 21L15.961 21L15.961 23L8.047 23L8.047 21L11.004 21L11.004 17L9.59 17C8.378 17 7.199 16.6 6.232 15.87C4.267 14.37 3.503 11.75 4.339 9.42L5.6805 5.6805ZM6.646 2.9892L7.148 1.59C7.321 1.27 7.692 1 8.062 1L15.946 1C16.368 1 16.745 1.26 16.888 1.66L19.669 9.42L19.742 9.64C20.3297 11.5195 19.9064 13.5485 18.6724 15.0155Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ni41r6fvi"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:wine-off-sharp-duotone",
	});
}

export default Component;
