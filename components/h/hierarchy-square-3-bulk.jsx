import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fybjpjygl.css';
import '../../css/v/v5y8_jbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fybjpjygl"/><path class="v5y8_jbcd"/></g>`,
		"fallback": "fmicon:hierarchy-square-3-bulk",
	});
}

export default Component;
