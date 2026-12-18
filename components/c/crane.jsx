import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q6vu0wbey.css';
import '../../css/v/va_k2y3nr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q6vu0wbey"/><line x1="9.25" x2="20.5" y1="3.5" y2="6.5"/><path class="va_k2y3nr"/><line x1="5" x2="13.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:crane",
	});
}

export default Component;
