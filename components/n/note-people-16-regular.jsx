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
		"content": `<style>.z5aekiwwk {
  fill: currentColor;
  d: path("M11.5 2A2.5 2.5 0 0 1 14 4.5v3.672a2.5 2.5 0 0 1-.732 1.767l-3.329 3.329A2.5 2.5 0 0 1 8.172 14H4.5A2.5 2.5 0 0 1 2 11.5V9.418q.47.08 1 .082v2A1.5 1.5 0 0 0 4.5 13H8v-2.5A2.5 2.5 0 0 1 10.5 8H13V4.5A1.5 1.5 0 0 0 11.5 3H9.121a2.25 2.25 0 0 0 .114-1zm-1 7A1.5 1.5 0 0 0 9 10.5v2.251q.125-.083.232-.19l3.329-3.329q.107-.107.19-.232zM4.4 4.5A1.6 1.6 0 0 1 6 6.1c0 1.183-.8 2.4-3 2.4S0 7.283 0 6.1a1.6 1.6 0 0 1 1.6-1.6zm3.4 0A1.2 1.2 0 0 1 9 5.7c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 7 6.1a2.6 2.6 0 0 0-.55-1.6zM3 0a1.75 1.75 0 1 1 0 3.5A1.75 1.75 0 0 1 3 0m4 1a1.25 1.25 0 1 1 0 2.5A1.25 1.25 0 0 1 7 1");
}
</style><path class="z5aekiwwk"/>`,
		"fallback": "fluent:note-people-16-regular",
	});
}

export default Component;
