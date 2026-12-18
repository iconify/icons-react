import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tdsvzyyvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tdsvzyyvl"/><line x1="12" x2="12" y1="3.35" y2="17.2"/></g>`,
		"fallback": "nodo:star-half",
	});
}

export default Component;
