import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hozrhz_zt.css';
import '../../css/l/l326p1myr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hozrhz_zt secondary"/><path class="l326p1myr primary"/></g>`,
		"fallback": "iconaut:haptic-feedback-hand-duotone",
	});
}

export default Component;
