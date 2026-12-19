import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ybq1r_b0w.css';
import '../../css/x/x1p_8zycj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ybq1r_b0w"/><path class="x1p_8zycj"/></g>`,
		"fallback": "fmicon:card-bold",
	});
}

export default Component;
