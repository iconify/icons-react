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
		"content": `<style>.z6n31e6pz {
  fill: currentColor;
  d: path("M17.75 3A3.25 3.25 0 0 1 21 6.25v11.5A3.25 3.25 0 0 1 17.75 21H6.25A3.25 3.25 0 0 1 3 17.75V6.25A3.25 3.25 0 0 1 6.25 3zM6.25 4.5A1.75 1.75 0 0 0 4.5 6.25v11.5c0 .966.784 1.75 1.75 1.75H13v-15zm10 10.5a.75.75 0 0 0 0 1.5h1.25a.75.75 0 0 0 0-1.5zm0-3.75a.75.75 0 0 0 0 1.5h1.25a.75.75 0 0 0 0-1.5zm0-3.75a.75.75 0 0 0 0 1.5h1.25a.75.75 0 0 0 0-1.5z");
}
</style><path class="z6n31e6pz"/>`,
		"fallback": "fluent:panel-square-right-text-24-filled",
	});
}

export default Component;
