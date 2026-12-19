import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z2z5aopuz.css';
import '../../css/j/j422fabob.css';
import '../../css/y/ynw8-bc_u.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z2z5aopuz"/><path class="j422fabob"/><path class="ynw8-bc_u"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:refresh-left-square-outline",
	});
}

export default Component;
