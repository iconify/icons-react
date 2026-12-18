import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ybxhqsjyl.css';
import '../../css/l/lloi2ryck.css';
import '../../css/x/xavonvb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ybxhqsjyl"/><line x1="6.5" x2="6.5" y1="6.75" y2="10.25"/><line x1="10" x2="10" y1="3.5" y2="10.25"/><circle class="lloi2ryck"/><path class="xavonvb1n"/></g>`,
		"fallback": "nodo:spellcheck",
	});
}

export default Component;
