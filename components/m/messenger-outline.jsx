import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e2jz3l3ql.css';
import '../../css/d/dtd4ktbfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e2jz3l3ql"/><path class="dtd4ktbfj"/></g>`,
		"fallback": "fmicon:messenger-outline",
	});
}

export default Component;
