import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j1voaub9j.css';
import '../../css/m/m97a12jyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j1voaub9j secondary"/><path class="m97a12jyg primary"/></g>`,
		"fallback": "iconaut:stairs-up-duotone",
	});
}

export default Component;
