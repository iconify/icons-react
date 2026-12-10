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
		"content": `<style>.hkpzz5bbt {
  fill: currentColor;
  d: path("M20.5 18q1.5 0 1.5 1.5c0 2-1.5 3.5-4.5 3.5S13 21.5 13 19.5q0-1.5 1.5-1.5zm-6.162-2c.178.375.42.713.714 1H7a2 2 0 1 0 0 4h5.2q.162.55.45 1H7a3 3 0 1 1 0-6zm3.162-4a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5M17 9a3 3 0 0 1 3 3l-.002.05a3.5 3.5 0 0 0-1.136-.775A2 2 0 0 0 17 10H7a2 2 0 1 0 0 4h7.036a3.5 3.5 0 0 0 0 1H7a3 3 0 1 1 0-6zm0-7a3 3 0 1 1 0 6H7a3 3 0 0 1 0-6z");
}
</style><path class="hkpzz5bbt"/>`,
		"fallback": "fluent:row-three-focus-top-person-24-light",
	});
}

export default Component;
