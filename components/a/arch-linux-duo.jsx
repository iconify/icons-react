import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kp4c206zv.css';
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
		"content": `<path class="kp4c206zv secondary"/><g class="dt0cm9dhy primary"><path class="f1ojpstto"/><path class="l33lwybrc"/></g>`,
		"fallback": "iconaut:arch-linux-duo",
	});
}

export default Component;
