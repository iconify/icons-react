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
		"content": `<style>.mgg5h8iim {
  fill: currentColor;
  d: path("M9.723 2.084a.5.5 0 0 1 .554 0a15.05 15.05 0 0 0 6.293 2.42A.5.5 0 0 1 17 5v4.5c0 3.891-2.307 6.73-6.82 8.467a.5.5 0 0 1-.36 0C5.307 16.23 3 13.39 3 9.5V5a.5.5 0 0 1 .43-.495a15.05 15.05 0 0 0 6.293-2.421m3.635 5.562a.5.5 0 0 0-.707 0L9 11.298L7.354 9.65l-.07-.057a.5.5 0 0 0-.638.764l2 2l.07.058a.5.5 0 0 0 .638-.058l4.004-4.004l.058-.07a.5.5 0 0 0-.058-.638");
}
</style><path class="mgg5h8iim"/>`,
		"fallback": "fluent:shield-task-20-filled",
	});
}

export default Component;
