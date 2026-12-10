import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.j85h66nel {
  fill: currentColor;
  d: path("M2 13H1v-3h1zm6 0H7v-3h1zm5 0h-2v-1h2zm2 0h-1v-1h-1v-1h1v-1h-3V9h3V7h1zm-4-1h-1v-2h1zM3 9h3V7h1v3H2V7h1zm8-1h-1V7h1zM4 7H3V4h1zm2 0H5V4h1zm8 0h-3V6h3zM5 4H4V2.5h1z");
}
</style><path class="j85h66nel"/>`,
		"fallback": "fluent:text-plain-16-regular",
	});
}

export default Component;
