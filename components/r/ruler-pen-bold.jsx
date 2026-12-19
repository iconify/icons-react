import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hbxxt0xmq.css';
import '../../css/d/d4_b7e18q.css';
import '../../css/r/rqgptbcrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hbxxt0xmq"/><path class="d4_b7e18q"/><path class="rqgptbcrh"/></g>`,
		"fallback": "fmicon:ruler-pen-bold",
	});
}

export default Component;
