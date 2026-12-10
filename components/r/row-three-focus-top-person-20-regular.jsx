import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.s118tybkf {
  fill: currentColor;
  d: path("M17.5 14a1.5 1.5 0 0 1 1.5 1.5c0 1.245-1 2.5-3.5 2.5S12 16.75 12 15.5a1.5 1.5 0 0 1 1.5-1.5zm-4.227-.99c-.724.065-1.36.44-1.773.99H6a1 1 0 1 0 0 2h5.038c.053.343.161.681.33 1H6a2 2 0 1 1 0-4h7.266zM15.5 9a2 2 0 1 1 0 4a2 2 0 0 1 0-4M14 8c.236 0 .462.042.672.117A3 3 0 0 0 13.269 9H6a1 1 0 0 0 0 2h6.5c0 .351.063.687.174 1H6a2 2 0 1 1 0-4zm0-5a2 2 0 1 1 0 4H6a2 2 0 1 1 0-4z");
}
</style><path class="s118tybkf"/>`,
		"fallback": "fluent:row-three-focus-top-person-20-regular",
	});
}

export default Component;
