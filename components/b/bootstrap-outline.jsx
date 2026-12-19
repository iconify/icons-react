import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hdsl0j0xs.css';
import '../../css/h/hi1oeszdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hdsl0j0xs"/><path class="hi1oeszdo"/></g>`,
		"fallback": "fmicon:bootstrap-outline",
	});
}

export default Component;
