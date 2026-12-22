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
		"content": `<style>.uk5g0825l {
  fill: currentColor;
  d: path("M11 7h1V4a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l6 6a2.414 2.414 0 0 1 0 3.414l-6 6a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 12 18v-3h-1c-1.381.001-2.748 1.163-3.668 2.082q-1.555 1.555-3.5 4.473a1 1 0 0 1-1.824-.679c.232-1.858.529-3.714.992-5.529C4.048 11.236 6.075 7.002 11 7");
}
</style><path class="uk5g0825l"/>`,
		"fallback": "coolicons:arrow-big-turn-up-right-fill",
	});
}

export default Component;
