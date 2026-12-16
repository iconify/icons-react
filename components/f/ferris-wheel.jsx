import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jjou0kbdr.css';
import '../../css/l/lzojyxb_q.css';
import '../../css/y/yu8gyub1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jjou0kbdr"/><path class="lzojyxb_q"/><path class="yu8gyub1i"/></g>`,
		"fallback": "withicons-bauhaus:ferris-wheel",
	});
}

export default Component;
