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
		"content": `<style>.z8f3s1bzi {
  fill: currentColor;
  d: path("M19.46 4.957c.341.514.54 1.13.54 1.793v12A3.25 3.25 0 0 1 16.75 22h-8c-.437 0-.854-.088-1.234-.244zM16.75 3.5c.584 0 1.13.155 1.605.425L6.298 20.879A3.24 3.24 0 0 1 5.5 18.75v-12A3.25 3.25 0 0 1 8.75 3.5zM13.25 1c1.492 0 2.85.568 3.872 1.5H8.75A4.25 4.25 0 0 0 4.5 6.75v12.372A5.73 5.73 0 0 1 3 15.25v-8.5A5.75 5.75 0 0 1 8.75 1z");
}
</style><path class="z8f3s1bzi"/>`,
		"fallback": "fluent:rectangle-portrait-slash-multiple-24-filled",
	});
}

export default Component;
