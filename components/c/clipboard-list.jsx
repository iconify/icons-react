import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pvn2--bfd.css';
import '../../css/t/t27gsebrm.css';
import '../../css/r/rkxvab8tp.css';
import '../../css/q/qp2kinbwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pvn2--bfd"/><path class="t27gsebrm"/><path class="rkxvab8tp"/><path class="qp2kinbwv"/></g>`,
		"fallback": "kubai-line:clipboard-list",
	});
}

export default Component;
