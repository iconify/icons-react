import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qgg9dy9mi.css';
import '../../css/d/d4scu-bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qgg9dy9mi"/><path class="d4scu-bbj"/></g>`,
		"fallback": "fmicon:message-notif-bold",
	});
}

export default Component;
