import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zgg9f6o9e.css';
import '../../css/j/jjbzdoitf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zgg9f6o9e"/><path class="jjbzdoitf"/></g>`,
		"fallback": "fmicon:send-2-outline",
	});
}

export default Component;
