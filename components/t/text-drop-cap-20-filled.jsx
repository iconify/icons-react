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
		"content": `<style>.fnczy_bro {
  fill: currentColor;
  d: path("M16.25 15a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1 0-1.5zM7.5 3a.75.75 0 0 1 .692.462l3.75 9a.75.75 0 0 1-1.384.576L9.5 10.5h-4l-1.058 2.538a.75.75 0 0 1-1.384-.576l3.75-9A.75.75 0 0 1 7.5 3m8.75 8a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zM6.125 9h2.75L7.5 5.7zM16.25 7.5a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zm0-3.5a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5z");
}
</style><path class="fnczy_bro"/>`,
		"fallback": "fluent:text-drop-cap-20-filled",
	});
}

export default Component;
