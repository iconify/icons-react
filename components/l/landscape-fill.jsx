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
		"content": `<style>.oywex4glp {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M1 8C1 5.2386 3.2386 3 6 3L18 3C20.7614 3 23 5.2386 23 8L23 16C23 18.7614 20.7614 21 18 21L6 21C3.2386 21 1 18.7614 1 16L1 8ZM12 7C10.3431 7 9 8.3431 9 10C9 11.6569 10.3431 13 12 13C13.6569 13 15 11.6569 15 10C15 8.3431 13.6569 7 12 7ZM7.101 19L16.899 19C16.4238 16.672 14.376 15 12 15C9.624 15 7.5762 16.672 7.101 19Z");
}
</style><path clip-rule="evenodd" class="oywex4glp"/>`,
		"fallback": "keyline-icons:landscape-fill",
	});
}

export default Component;
