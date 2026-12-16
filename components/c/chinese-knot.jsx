import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bcojrpeii.css';
import '../../css/s/s0l_accpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bcojrpeii"/><path class="s0l_accpw wm-a"/></g>`,
		"fallback": "withicons:chinese-knot",
	});
}

export default Component;
