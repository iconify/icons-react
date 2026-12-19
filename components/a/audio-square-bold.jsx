import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4pzz5dno.css';
import '../../css/o/oxjoi9brh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a4pzz5dno"/><path class="oxjoi9brh"/></g>`,
		"fallback": "fmicon:audio-square-bold",
	});
}

export default Component;
