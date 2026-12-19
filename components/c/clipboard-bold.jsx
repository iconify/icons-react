import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ef3dv1b0h.css';
import '../../css/d/dgjswrm-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ef3dv1b0h"/><path class="dgjswrm-x"/></g>`,
		"fallback": "fmicon:clipboard-bold",
	});
}

export default Component;
