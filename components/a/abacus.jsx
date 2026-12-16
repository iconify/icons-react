import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rj7s5qbms.css';
import '../../css/l/lt_zc164x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rj7s5qbms"/><path class="lt_zc164x"/></g>`,
		"fallback": "withicons-retro:abacus",
	});
}

export default Component;
