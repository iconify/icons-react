import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g001grb5q.css';
import '../../css/x/xn7c8-6gr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g001grb5q"/><path class="xn7c8-6gr"/></g>`,
		"fallback": "fmicon:blur-bulk",
	});
}

export default Component;
