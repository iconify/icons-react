import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yiu5unbep.css';
import '../../css/j/jb44dovrd.css';
import '../../css/x/x7edwmc1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yiu5unbep"/><path class="jb44dovrd"/><path class="x7edwmc1t"/></g>`,
		"fallback": "fmicon:wind-2-bulk",
	});
}

export default Component;
