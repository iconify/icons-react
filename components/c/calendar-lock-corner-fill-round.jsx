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
		"content": `<style>.k_f9hhqhr {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h17.5a.5.5 0 0 1 0 1H18a4.99 4.99 0 0 0-5.001 4.721a1 1 0 0 1-.166.498a5.03 5.03 0 0 0-.553 4.449a.998.998 0 0 1-.943 1.332H8a5 5 0 0 1-5-5Zm16 12h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="k_f9hhqhr"/>`,
		"fallback": "coolicons:calendar-lock-corner-fill-round",
	});
}

export default Component;
