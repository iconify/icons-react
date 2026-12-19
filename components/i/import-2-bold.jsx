import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i0u9mbbwx.css';
import '../../css/i/infsj3bns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i0u9mbbwx"/><path class="infsj3bns"/></g>`,
		"fallback": "fmicon:import-2-bold",
	});
}

export default Component;
