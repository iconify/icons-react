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

.ni41r6fvi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.5661 16.5661C15.89 16.85 15.1602 17 14.418 17L13.004 17L13.004 21L15.961 21L15.961 23L8.047 23L8.047 21L11.004 21L11.004 17L9.59 17C8.378 17 7.199 16.6 6.232 15.87C4.267 14.37 3.503 11.75 4.339 9.42L5.6805 5.6805ZM6.646 2.9892L7.148 1.59C7.321 1.27 7.692 1 8.062 1L15.946 1C16.368 1 16.745 1.26 16.888 1.66L19.669 9.42L19.742 9.64C20.3297 11.5195 19.9064 13.5485 18.6724 15.0155Z");
  stroke: none;
}

.ooat-gbmc {
  d: path("M6.459 6.459L5.276 9.76C4.586 11.68 5.219 13.84 6.834 15.07C7.628 15.67 8.593 16 9.586 16L14.414 16C14.8822 16 15.3446 15.9265 15.7858 15.7858M12 16L12 22M12 22L8.043 22M12 22L15.957 22M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path class="ni41r6fvi"/><path class="ooat-gbmc"/></g>`,
		"fallback": "keyline-icons:wine-off-sharp-two-tone",
	});
}

export default Component;
