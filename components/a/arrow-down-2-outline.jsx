import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/h/h7d_fxb5i.css';
import '../../css/e/e_k92bb6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="h7d_fxb5i"/><path class="e_k92bb6u"/></g>`,
		"fallback": "fmicon:arrow-down-2-outline",
	});
}

export default Component;
