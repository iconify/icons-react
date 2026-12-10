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
		"content": `<style>.nv6i3295x {
  fill: currentColor;
  d: path("M17.75 2A3.25 3.25 0 0 1 21 5.25v13.5A3.25 3.25 0 0 1 17.75 22h-7.5a3.25 3.25 0 0 1-3.24-3h3.74A3.25 3.25 0 0 0 14 15.75v-6.5A3.25 3.25 0 0 0 10.75 6H7v-.75A3.25 3.25 0 0 1 10.25 2zM13 15.75A2.25 2.25 0 0 1 10.75 18h-6.5A2.25 2.25 0 0 1 2 15.75V11.5h11zM10.75 7A2.25 2.25 0 0 1 13 9.25V10H2v-.75A2.25 2.25 0 0 1 4.25 7z");
}
</style><path class="nv6i3295x"/>`,
		"fallback": "fluent:window-rectangle-portrait-24-filled",
	});
}

export default Component;
