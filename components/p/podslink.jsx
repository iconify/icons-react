import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dhz1b0bfv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.607 17.866c0-2.787 3.44-4.18 6.487-4.18c3.31 0 7.054 2.917 7.054 6.357V35.39c0 .806-.653 1.459-1.459 1.459h-3.853a1.46 1.46 0 0 1-1.459-1.459v-7.77c-4.07 1.524-6.77-2.094-6.77-4.14zM40.393 9.68c0-2.787-3.44-4.18-6.487-4.18c-3.31 0-7.054 2.917-7.054 6.357v15.349c0 .805.653 1.458 1.459 1.458h3.853c.806 0 1.459-.653 1.459-1.459v-7.772c4.07 1.524 6.77-2.094 6.77-4.14zm-6.626 27.29h-3.236v-3.342l-3.984 5.529h3.236V42.5z");
}
</style><path class="dhz1b0bfv"/>`,
		"fallback": "arcticons:podslink",
	});
}

export default Component;
