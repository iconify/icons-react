import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f3ezcwbfp.css';
import '../../css/v/vbsbq4bno.css';
import '../../css/q/qzo1_cchm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f3ezcwbfp"/><path class="vbsbq4bno"/><path class="qzo1_cchm"/></g>`,
		"fallback": "fmicon:bus-bold",
	});
}

export default Component;
