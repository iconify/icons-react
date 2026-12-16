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
		"content": `<style>.foxlffb0r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m37.456 19.792l-19.99-8.722c-3.406-1.486-7.143 1.272-6.727 4.965l2.442 21.673c.416 3.692 4.673 5.55 7.663 3.343L38.392 28.1c2.99-2.207 2.47-6.823-.936-8.309");
}

.iw101acjp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.193 18.808a4.8 4.8 0 0 0-1.428-1.24L14.883 6.66c-3.218-1.867-7.236.456-7.236 4.176v21.817c0 3.06 2.73 5.18 5.509 4.772");
}
</style><path class="iw101acjp"/><path class="foxlffb0r"/>`,
		"fallback": "arcticons:cembra",
	});
}

export default Component;
