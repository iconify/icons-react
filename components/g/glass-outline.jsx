import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o4zdleacv.css';
import '../../css/i/ib-c2ibqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o4zdleacv"/><path class="ib-c2ibqc"/></g>`,
		"fallback": "fmicon:glass-outline",
	});
}

export default Component;
