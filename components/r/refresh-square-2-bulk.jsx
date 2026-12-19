import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yuh4s2bik.css';
import '../../css/j/jcfhrfb8b.css';
import '../../css/a/alt11jb-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yuh4s2bik"/><path class="jcfhrfb8b"/><path class="alt11jb-q"/></g>`,
		"fallback": "fmicon:refresh-square-2-bulk",
	});
}

export default Component;
