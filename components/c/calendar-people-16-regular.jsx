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
		"content": `<style>.yi73jebbm {
  fill: currentColor;
  d: path("M11.4 12a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4A1.6 1.6 0 0 1 8.6 12zm3.4 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 14 13.6a2.6 2.6 0 0 0-.55-1.6zM11.5 2A2.5 2.5 0 0 1 14 4.5v3c-.36 0-.699.085-1 .234V6H3v5.5A1.5 1.5 0 0 0 4.5 13h1.571a2.6 2.6 0 0 0-.071.6q.001.198.025.4H4.5A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2zM10 7.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M4.5 3A1.5 1.5 0 0 0 3 4.5V5h10v-.5A1.5 1.5 0 0 0 11.5 3z");
}
</style><path class="yi73jebbm"/>`,
		"fallback": "fluent:calendar-people-16-regular",
	});
}

export default Component;
