import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jnke2cbjf.css';
import '../../css/q/q_n49z9qi.css';
import '../../css/r/r0wly8bcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jnke2cbjf"/><path class="q_n49z9qi"/><path class="r0wly8bcx"/></g>`,
		"fallback": "fmicon:note-text-bold",
	});
}

export default Component;
