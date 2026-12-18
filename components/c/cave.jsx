import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1dt8mb0n.css';
import '../../css/o/o80sakbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q1dt8mb0n"/><path class="o80sakbkh"/></g>`,
		"fallback": "nodo:cave",
	});
}

export default Component;
