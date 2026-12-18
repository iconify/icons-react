import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qs9lx5bab.css';
import '../../css/j/jbsal_bhp.css';
import '../../css/z/zg41i-b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qs9lx5bab"/><path class="jbsal_bhp"/><path class="zg41i-b7t"/></g>`,
		"fallback": "nodo:recursion",
	});
}

export default Component;
