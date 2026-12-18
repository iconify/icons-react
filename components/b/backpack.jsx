import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tc_4wufxh.css';
import '../../css/z/zqqjo_b2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tc_4wufxh"/><path class="zqqjo_b2a"/><line x1="9.5" x2="14.5" y1="11.25" y2="11.25"/></g>`,
		"fallback": "nodo:backpack",
	});
}

export default Component;
