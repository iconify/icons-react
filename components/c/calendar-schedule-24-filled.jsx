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
		"content": `<style>.bid3krl8x {
  fill: currentColor;
  d: path("M21 17.75A3.25 3.25 0 0 1 17.75 21H6.25A3.25 3.25 0 0 1 3 17.75V8.5h18zM12.75 15a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5zm-5-3.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5zm10-8.5A3.25 3.25 0 0 1 21 6.25V7H3v-.75A3.25 3.25 0 0 1 6.25 3z");
}
</style><path class="bid3krl8x"/>`,
		"fallback": "fluent:calendar-schedule-24-filled",
	});
}

export default Component;
