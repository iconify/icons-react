import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4tcqxmoo.css';
import '../../css/p/pdmw9q3lh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a4tcqxmoo"/><path class="pdmw9q3lh"/></g>`,
		"fallback": "fmicon:directbox-default-2-bold",
	});
}

export default Component;
