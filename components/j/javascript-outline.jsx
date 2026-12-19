import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hx3gyhury.css';
import '../../css/b/b7nfh1_9r.css';
import '../../css/z/z79e_-6tj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hx3gyhury"/><path class="b7nfh1_9r"/><path class="z79e_-6tj"/></g>`,
		"fallback": "fmicon:javascript-outline",
	});
}

export default Component;
