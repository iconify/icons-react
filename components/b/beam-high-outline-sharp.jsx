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
		"content": `<style>.vs9vv8c_g {
  fill: currentColor;
  d: path("M18.613 8.25q-.388-1.875-1.038-3.05L5 9.7v4.6l12.575 4.5q.65-1.175 1.038-3.05T19 12t-.387-3.75M21 12q0 2.725-.712 5.175t-1.963 4L3 15.7V8.3l15.325-5.475q1.25 1.55 1.963 4T21 12M5 9.7v4.6z");
}
</style><path class="vs9vv8c_g"/>`,
		"fallback": "material-symbols:beam-high-outline-sharp",
	});
}

export default Component;
