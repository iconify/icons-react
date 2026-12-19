import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/te23sn-rr.css';
import '../../css/b/bq1uy9b1i.css';
import '../../css/z/zyhl7ynhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="te23sn-rr"/><path class="bq1uy9b1i"/><path class="zyhl7ynhj"/></g>`,
		"fallback": "fmicon:status-outline",
	});
}

export default Component;
