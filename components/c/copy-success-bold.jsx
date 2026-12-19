import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b7w44xbjx.css';
import '../../css/g/g3lbebcvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b7w44xbjx"/><path class="g3lbebcvs"/></g>`,
		"fallback": "fmicon:copy-success-bold",
	});
}

export default Component;
