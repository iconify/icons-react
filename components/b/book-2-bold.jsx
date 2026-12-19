import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nfodmxsvn.css';
import '../../css/w/wbzjy8o2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nfodmxsvn"/><path class="wbzjy8o2q"/></g>`,
		"fallback": "fmicon:book-2-bold",
	});
}

export default Component;
