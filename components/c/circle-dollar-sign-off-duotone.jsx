import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aa074s_vx.css';
import '../../css/p/ps6v86bkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aa074s_vx secondary"/><path class="primary ps6v86bkf"/></g>`,
		"fallback": "iconaut:circle-dollar-sign-off-duotone",
	});
}

export default Component;
