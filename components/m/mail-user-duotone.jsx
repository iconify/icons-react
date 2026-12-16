import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uiytr-b6s.css';
import '../../css/s/s7bosl7mh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary uiytr-b6s"/><path class="primary s7bosl7mh"/></g>`,
		"fallback": "iconaut:mail-user-duotone",
	});
}

export default Component;
