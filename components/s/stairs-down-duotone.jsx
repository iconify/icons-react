import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j1voaub9j.css';
import '../../css/d/dzmdj2b5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j1voaub9j secondary"/><path class="dzmdj2b5a primary"/></g>`,
		"fallback": "iconaut:stairs-down-duotone",
	});
}

export default Component;
