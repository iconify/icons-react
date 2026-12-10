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
		"content": `<style>.dfh0v2bib {
  fill: currentColor;
  d: path("M17.5 3A3.5 3.5 0 0 1 21 6.5v11a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 17.5v-11A3.5 3.5 0 0 1 6.5 3zm.56 12H19v-.94zm.47-5.47L13.06 15h2.88L19 11.94V9.5h-.442zm-5 0L8.06 15h2.88l5.5-5.5h-2.882zm-5 0L5 13.06V15h.94l5.5-5.5H8.558zM5 10.94L6.44 9.5H5zM6.5 5A1.5 1.5 0 0 0 5 6.5V8h14V6.5A1.5 1.5 0 0 0 17.5 5z");
}
</style><path class="dfh0v2bib"/>`,
		"fallback": "fluent:calendar-pattern-24-filled",
	});
}

export default Component;
