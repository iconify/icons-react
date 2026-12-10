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
		"content": `<style>.vaiuoacrg {
  fill: currentColor;
  d: path("M5.5 12a4.5 4.5 0 0 1 3.668 7.107l2.612 2.613a.75.75 0 1 1-1.06 1.06l-2.613-2.612A4.5 4.5 0 1 1 5.5 12m0 1.5a3 3 0 1 0 0 6a3 3 0 0 0 0-6M21 17.75A3.25 3.25 0 0 1 17.75 21h-5.275l-2.05-2.05A5.5 5.5 0 0 0 3 11.6V8.5h18.001zM17.75 3A3.25 3.25 0 0 1 21 6.25V7H3v-.75A3.25 3.25 0 0 1 6.25 3z");
}
</style><path class="vaiuoacrg"/>`,
		"fallback": "fluent:calendar-search-24-filled",
	});
}

export default Component;
