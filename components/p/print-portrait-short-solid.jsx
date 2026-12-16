import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tw8--foml.css';
import '../../css/f/f62n1kbbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tw8--foml"/><path class="f62n1kbbr"/></g>`,
		"fallback": "iconaut:print-portrait-short-solid",
	});
}

export default Component;
