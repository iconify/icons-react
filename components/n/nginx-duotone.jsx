import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c2z1-0brq.css';
import '../../css/v/v6skj5bau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c2z1-0brq secondary"/><path class="primary v6skj5bau"/></g>`,
		"fallback": "iconaut:nginx-duotone",
	});
}

export default Component;
