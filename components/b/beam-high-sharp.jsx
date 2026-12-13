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
		"content": `<style>.i-ipr9b3r {
  fill: currentColor;
  d: path("M21 12q0 2.725-.712 5.175t-1.963 4L3 15.7V8.3l15.325-5.475q1.25 1.55 1.963 4T21 12");
}
</style><path class="i-ipr9b3r"/>`,
		"fallback": "material-symbols:beam-high-sharp",
	});
}

export default Component;
