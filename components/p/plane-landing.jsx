import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7f9pccqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o7f9pccqp"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:plane-landing",
	});
}

export default Component;
