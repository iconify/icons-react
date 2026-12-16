import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/welmsqb5e.css';
import '../../css/v/v4f2rb67x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary welmsqb5e"/><path class="primary v4f2rb67x"/></g>`,
		"fallback": "iconaut:smartphone-record-duotone",
	});
}

export default Component;
