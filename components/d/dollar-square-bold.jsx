import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fbjf1ob7h.css';
import '../../css/o/opr2hobhw.css';
import '../../css/n/nta9qibrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fbjf1ob7h"/><path class="opr2hobhw"/><path class="nta9qibrp"/></g>`,
		"fallback": "fmicon:dollar-square-bold",
	});
}

export default Component;
