import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wpkomzb1p.css';
import '../../css/y/yfdhdplxj.css';
import '../../css/p/pksyf1qzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wpkomzb1p"/><rect class="yfdhdplxj"/><path class="pksyf1qzz"/></g>`,
		"fallback": "nodo:soccer-goal",
	});
}

export default Component;
