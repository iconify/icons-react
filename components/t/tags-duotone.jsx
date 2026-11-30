import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cz-po7b0i.css';
import '../../css/q/q0fmjm9dy.css';
import '../../css/x/xq1z-lb8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cz-po7b0i"/><path class="cz-po7b0i"/><path class="q0fmjm9dy"/><path class="xq1z-lb8e"/></g>`,
		"fallback": "kineticons:tags-duotone",
	});
}

export default Component;
