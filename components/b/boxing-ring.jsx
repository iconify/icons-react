import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c19oau7pu.css';
import '../../css/z/zh-x3bn0l.css';
import '../../css/o/oei8ro5al.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c19oau7pu"/><rect class="zh-x3bn0l"/><path class="oei8ro5al"/></g>`,
		"fallback": "nodo:boxing-ring",
	});
}

export default Component;
