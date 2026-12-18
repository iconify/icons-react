import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pf830obhj.css';
import '../../css/j/j1wzh0bob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pf830obhj"/><path class="j1wzh0bob"/></g>`,
		"fallback": "nodo:arrow-curve-down-right",
	});
}

export default Component;
