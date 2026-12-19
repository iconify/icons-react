import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y0lamubcf.css';
import '../../css/c/cn4vb_wik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y0lamubcf"/><path class="cn4vb_wik"/></g>`,
		"fallback": "fmicon:programming-arrows-bold",
	});
}

export default Component;
