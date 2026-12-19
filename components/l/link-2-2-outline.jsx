import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ez8j4sdic.css';
import '../../css/r/r92sztbce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ez8j4sdic"/><path class="r92sztbce"/></g>`,
		"fallback": "fmicon:link-2-2-outline",
	});
}

export default Component;
