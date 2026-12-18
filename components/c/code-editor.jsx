import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/g/gt_8xye9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ji76vwbno"/><line x1="2.5" x2="21.5" y1="8.5" y2="8.5"/><path class="gt_8xye9t"/><line x1="13" x2="11" y1="11.5" y2="17"/></g>`,
		"fallback": "nodo:code-editor",
	});
}

export default Component;
