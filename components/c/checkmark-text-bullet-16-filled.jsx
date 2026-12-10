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
		"content": `<style>.vrnakyb0t {
  fill: currentColor;
  d: path("M2.25 11.5a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5m12 .5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5zm-2.28-9.53a.75.75 0 1 1 1.06 1.06l-6.5 6.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06L6 8.44z");
}
</style><path class="vrnakyb0t"/>`,
		"fallback": "fluent:checkmark-text-bullet-16-filled",
	});
}

export default Component;
