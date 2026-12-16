import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d0dc9ubux.css';
import '../../css/f/f2wul70vh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d0dc9ubux secondary"/><path class="f2wul70vh primary"/></g>`,
		"fallback": "iconaut:print-landscape-short-duotone",
	});
}

export default Component;
