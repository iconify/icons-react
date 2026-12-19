import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iy2t9tbny.css';
import '../../css/h/ho5hhxf-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iy2t9tbny"/><path class="ho5hhxf-p"/></g>`,
		"fallback": "fmicon:mouse-square-outline",
	});
}

export default Component;
