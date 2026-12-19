import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/j/j4w5q64ib.css';
import '../../css/b/b_oshwbgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="j4w5q64ib"/><path class="b_oshwbgc"/></g>`,
		"fallback": "fmicon:eraser-type-paragraph-character-outline",
	});
}

export default Component;
