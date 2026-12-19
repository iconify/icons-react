import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k_4--s7-w.css';
import '../../css/x/xzjq7mboe.css';
import '../../css/h/h11php9eh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k_4--s7-w"/><path class="xzjq7mboe"/><path class="h11php9eh"/></g>`,
		"fallback": "fmicon:bluetooth-2-bold",
	});
}

export default Component;
