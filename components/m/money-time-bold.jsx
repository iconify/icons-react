import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hzn1veb7y.css';
import '../../css/u/uege8vbyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hzn1veb7y"/><path class="uege8vbyu"/></g>`,
		"fallback": "fmicon:money-time-bold",
	});
}

export default Component;
