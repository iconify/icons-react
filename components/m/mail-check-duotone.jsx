import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wvmm6dbmm.css';
import '../../css/m/mbz4duvjr.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/q/ql9w4rbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wvmm6dbmm"/><path class="mbz4duvjr"/><path class="rhstsgbkl"/><path class="ql9w4rbqj"/></g>`,
		"fallback": "kineticons:mail-check-duotone",
	});
}

export default Component;
