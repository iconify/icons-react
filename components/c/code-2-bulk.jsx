import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y1filmbms.css';
import '../../css/a/ao1dsyb7o.css';
import '../../css/w/wp4d3-b0y.css';
import '../../css/o/oj9luq8qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y1filmbms"/><path class="ao1dsyb7o"/><path class="wp4d3-b0y"/><path class="oj9luq8qk"/></g>`,
		"fallback": "fmicon:code-2-bulk",
	});
}

export default Component;
