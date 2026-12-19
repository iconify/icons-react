import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vagdqbb8n.css';
import '../../css/z/zmo03pkjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vagdqbb8n"/><path class="zmo03pkjp"/></g>`,
		"fallback": "fmicon:size-outline",
	});
}

export default Component;
