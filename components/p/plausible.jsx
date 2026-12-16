import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a47tz8bxx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18 42.5h-6.5c-1.108 0-2-.892-2-2v-33c0-1.108.892-2.004 2-2l14.5.055M21.5 30.5V39m0 0a3.5 3.5 0 0 1-3.5 3.5m8-36.945c6.904 0 12.5 5.596 12.5 12.5s-5.596 12.5-12.5 12.5m-4.5-.055l4.5.055");
}

.er5p_eelp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 26s2-4 4-4s3 2 5 2s3-9 6-9s4.5 3 6 3s5.059-8 5.059-8");
}
</style><path class="a47tz8bxx"/><path class="er5p_eelp"/>`,
		"fallback": "arcticons:plausible",
	});
}

export default Component;
