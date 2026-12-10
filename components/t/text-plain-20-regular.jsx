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
		"content": `<style>.bqp5euttb {
  fill: currentColor;
  d: path("M3 15H2v-3h1zm8 0h-1v-3h1zm5 0h-2v-1h2zm2 0h-1v-1h-1v-1h1v-2h-3v-1h3V8h1zm-4-1h-1v-1h1zm-1-1h-1v-1h1zm-9-2h5V9h1v3H3V9h1zm10 1h-1v-1h1zM5 9H4V7h1zm4 0H8V7h1zm5 0h-1V8h1zm3-1h-3V7h3zM6 7H5V5h1zm2 0H7V5h1zM7 5H6V3.5h1z");
}
</style><path class="bqp5euttb"/>`,
		"fallback": "fluent:text-plain-20-regular",
	});
}

export default Component;
