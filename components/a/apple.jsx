import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zr74tbccd.css';
import '../../css/q/qyq8tbcjd.css';
import '../../css/h/hwwm80bid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zr74tbccd"/><path class="qyq8tbcjd"/><path class="hwwm80bid"/></g>`,
		"fallback": "kubai-line:apple",
	});
}

export default Component;
