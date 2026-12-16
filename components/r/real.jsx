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
		"content": `<style>.ygucfu7zs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m13.965 10.442l-1.876-3.21H5.5l19.598 33.536l3.147-5.89L16.483 14.75h17.842l-3.418 5.127h5.303l3.418-5.127l2.872-4.308z");
}
</style><path class="ygucfu7zs"/>`,
		"fallback": "arcticons:real",
	});
}

export default Component;
