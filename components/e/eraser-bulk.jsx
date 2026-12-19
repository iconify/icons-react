import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j74xz2bhl.css';
import '../../css/r/rdbxxt_1a.css';
import '../../css/j/j_9wwpidj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j74xz2bhl"/><path class="rdbxxt_1a"/><path class="j_9wwpidj"/></g>`,
		"fallback": "fmicon:eraser-bulk",
	});
}

export default Component;
