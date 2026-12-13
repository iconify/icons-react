import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ovrb4ib7o.css';
import '../../css/f/fhy8q78_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ovrb4ib7o secondary"/><path class="fhy8q78_t primary"/></g>`,
		"fallback": "iconaut:intercom-duotone",
	});
}

export default Component;
