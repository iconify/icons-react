import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/knnmt_b0g.css';
import '../../css/q/qhvjfbceb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="knnmt_b0g"/><path class="qhvjfbceb"/></g>`,
		"fallback": "fmicon:airpod-bold",
	});
}

export default Component;
