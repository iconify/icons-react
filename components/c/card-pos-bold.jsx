import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wfdov-3dl.css';
import '../../css/v/vznrunbvi.css';
import '../../css/o/opa7k60_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wfdov-3dl"/><path class="vznrunbvi"/><path class="opa7k60_y"/></g>`,
		"fallback": "fmicon:card-pos-bold",
	});
}

export default Component;
