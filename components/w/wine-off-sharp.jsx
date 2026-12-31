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
		"content": `<style>.st-r-kekn {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6.459 6.459L5.276 9.76C4.586 11.68 5.219 13.84 6.834 15.07C7.628 15.67 8.593 16 9.586 16L14.414 16C14.8822 16 15.3446 15.9265 15.7858 15.7858M18.0407 14.1949C18.9867 12.9542 19.2709 11.2817 18.724 9.76L15.943 2L8.057 2L7.5831 3.3223M12 16L12 22M12 22L8.043 22M12 22L15.957 22M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="st-r-kekn"/>`,
		"fallback": "keyline-icons:wine-off-sharp",
	});
}

export default Component;
