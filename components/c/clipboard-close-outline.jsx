import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n-qfpihxq.css';
import '../../css/h/hl485kbwt.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/c/c5lkmccoo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n-qfpihxq"/><path class="hl485kbwt"/><path class="z3xgsmbkk"/><path class="c5lkmccoo"/></g>`,
		"fallback": "fmicon:clipboard-close-outline",
	});
}

export default Component;
