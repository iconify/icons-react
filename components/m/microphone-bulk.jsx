import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n588twb3q.css';
import '../../css/z/zv0zmwbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n588twb3q"/><path class="zv0zmwbgo"/></g>`,
		"fallback": "fmicon:microphone-bulk",
	});
}

export default Component;
