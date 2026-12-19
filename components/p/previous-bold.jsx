import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/ze7madhtr.css';
import '../../css/l/l853m6bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ze7madhtr"/><path class="l853m6bxf"/></g>`,
		"fallback": "fmicon:previous-bold",
	});
}

export default Component;
