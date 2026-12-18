import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qv1e3foyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qv1e3foyp"/><line x1="10.75" x2="13.5" y1="11" y2="11"/></g>`,
		"fallback": "nodo:hand-point-left",
	});
}

export default Component;
