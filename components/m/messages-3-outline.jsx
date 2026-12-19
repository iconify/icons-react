import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwqlfnbbz.css';
import '../../css/h/hrmq57fsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kwqlfnbbz"/><path class="hrmq57fsx"/></g>`,
		"fallback": "fmicon:messages-3-outline",
	});
}

export default Component;
