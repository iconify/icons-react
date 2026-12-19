import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y31fro9dy.css';
import '../../css/f/f7x1d9bmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y31fro9dy"/><path class="f7x1d9bmw"/></g>`,
		"fallback": "fmicon:flag-2-bulk",
	});
}

export default Component;
