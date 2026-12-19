import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p16p4fa4h.css';
import '../../css/c/ccf255bgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p16p4fa4h"/><path class="ccf255bgl"/></g>`,
		"fallback": "fmicon:folder-2-bulk",
	});
}

export default Component;
