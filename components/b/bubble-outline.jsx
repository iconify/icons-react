import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_figebcn.css';
import '../../css/b/byp032blc.css';
import '../../css/d/djhhfz_iy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t_figebcn"/><path class="byp032blc"/><path class="djhhfz_iy"/></g>`,
		"fallback": "fmicon:bubble-outline",
	});
}

export default Component;
