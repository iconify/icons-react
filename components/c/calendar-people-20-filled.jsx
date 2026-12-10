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
		"content": `<style>.u6ayib4ab {
  fill: currentColor;
  d: path("M14.4 15a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4a1.6 1.6 0 0 1 1.6-1.6zm3.4 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 17 16.6a2.6 2.6 0 0 0-.55-1.6zm-.8-4.5c-.581 0-1.11.22-1.51.582a2.75 2.75 0 1 0-4.54 3A2.6 2.6 0 0 0 9 16.6q.001.199.025.4H5.5A2.5 2.5 0 0 1 3 14.5V7h14zm-4 0a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M14.5 3A2.5 2.5 0 0 1 17 5.5V6H3v-.5A2.5 2.5 0 0 1 5.5 3z");
}
</style><path class="u6ayib4ab"/>`,
		"fallback": "fluent:calendar-people-20-filled",
	});
}

export default Component;
