import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ngnivsbme.css';
import '../../css/x/x-6p0kb9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ngnivsbme"/><path class="x-6p0kb9v"/></g>`,
		"fallback": "fmicon:login-bulk",
	});
}

export default Component;
