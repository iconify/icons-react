import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yx6ni2pxm.css';
import '../../css/x/xxk-m2b_s.css';
import '../../css/p/ph3tth8gx.css';
import '../../css/j/jr421kbnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yx6ni2pxm"/><rect class="xxk-m2b_s"/><rect class="ph3tth8gx"/><path class="jr421kbnj"/></g>`,
		"fallback": "nodo:memory",
	});
}

export default Component;
