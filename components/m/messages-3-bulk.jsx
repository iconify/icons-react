import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yvf-u_3gi.css';
import '../../css/h/hf9qw3bvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yvf-u_3gi"/><path class="hf9qw3bvj"/></g>`,
		"fallback": "fmicon:messages-3-bulk",
	});
}

export default Component;
