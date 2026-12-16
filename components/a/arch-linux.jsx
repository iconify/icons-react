import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f1ojpstto.css';
import '../../css/l/l33lwybrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f1ojpstto"/><path class="l33lwybrc"/></g>`,
		"fallback": "iconaut:arch-linux",
	});
}

export default Component;
