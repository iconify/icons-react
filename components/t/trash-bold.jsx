import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v2uqkzbek.css';
import '../../css/y/y2a9-2jlc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v2uqkzbek"/><path class="y2a9-2jlc"/></g>`,
		"fallback": "fmicon:trash-bold",
	});
}

export default Component;
