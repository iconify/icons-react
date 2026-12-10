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
		"content": `<style>.kp0z32hdd {
  fill: currentColor;
  d: path("M17.5 2a.5.5 0 0 1 .5.5v17.793l3.146-3.146a.5.5 0 1 1 .707.707l-4 4a.5.5 0 0 1-.707 0l-4-4a.5.5 0 1 1 .707-.707L17 20.293V2.5a.5.5 0 0 1 .5-.5m-4 11a.5.5 0 0 1 0 1h-3a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1zm0-4a.5.5 0 0 1 0 1h-11a.5.5 0 0 1 0-1z");
}
</style><path class="kp0z32hdd"/>`,
		"fallback": "fluent:arrow-sort-down-lines-24-light",
	});
}

export default Component;
