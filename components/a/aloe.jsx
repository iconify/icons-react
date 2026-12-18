import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q5fwdekbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q5fwdekbz"/><line x1="5" x2="19" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:aloe",
	});
}

export default Component;
