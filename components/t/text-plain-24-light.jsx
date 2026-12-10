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
		"content": `<style>.t3g6sjw3i {
  fill: currentColor;
  d: path("M4 20H3v-5h1zm9 0h-1v-5h1zm6 0h-3v-1h3zm3 0h-1v-1h-2v-1h2v-3h-5v-1h5v-3h1zm-6-1h-1v-4h1zM5 14h6v-3h1v4H4v-4h1zm11-2h-1v-1h1zM6 11H5V8h1zm5 0h-1V8h1zm10 0h-5v-1h5zM7 8H6V5h1zm3 0H9V5h1zM9 5H7V3h2z");
}
</style><path class="t3g6sjw3i"/>`,
		"fallback": "fluent:text-plain-24-light",
	});
}

export default Component;
