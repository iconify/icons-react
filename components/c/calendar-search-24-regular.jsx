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
		"content": `<style>.gwaqw1rky {
  fill: currentColor;
  d: path("M5.5 12a4.5 4.5 0 0 1 3.668 7.107l2.612 2.613a.75.75 0 1 1-1.06 1.06l-2.613-2.612A4.5 4.5 0 1 1 5.5 12m0 1.5a3 3 0 1 0 0 6a3 3 0 0 0 0-6M17.75 3A3.25 3.25 0 0 1 21 6.25v11.5A3.25 3.25 0 0 1 17.75 21h-5.275l-1.5-1.5h6.775a1.75 1.75 0 0 0 1.75-1.75V8.5h-15v2.592c-.53.097-1.034.27-1.5.509V6.25A3.25 3.25 0 0 1 6.25 3zM6.25 4.5A1.75 1.75 0 0 0 4.5 6.25V7h15v-.75a1.75 1.75 0 0 0-1.75-1.75z");
}
</style><path class="gwaqw1rky"/>`,
		"fallback": "fluent:calendar-search-24-regular",
	});
}

export default Component;
