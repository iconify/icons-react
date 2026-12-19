import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d_ab2y8hj.css';
import '../../css/i/ia35-vbwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d_ab2y8hj"/><path class="ia35-vbwu"/></g>`,
		"fallback": "fmicon:cloud-sunny-bold",
	});
}

export default Component;
