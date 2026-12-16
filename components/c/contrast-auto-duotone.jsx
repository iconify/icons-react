import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dh8axsxsi.css';
import '../../css/d/dda9clb6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dh8axsxsi secondary"/><path class="dda9clb6u primary"/></g>`,
		"fallback": "iconaut:contrast-auto-duotone",
	});
}

export default Component;
