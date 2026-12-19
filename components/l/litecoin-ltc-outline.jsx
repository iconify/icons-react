import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j5hsgsbgj.css';
import '../../css/a/axd_qcksq.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j5hsgsbgj"/><path class="axd_qcksq"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:litecoin-ltc-outline",
	});
}

export default Component;
