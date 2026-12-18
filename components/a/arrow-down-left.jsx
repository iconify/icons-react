import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d6pmkhbnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="18" x2="6" y1="6" y2="18"/><path class="d6pmkhbnf"/></g>`,
		"fallback": "nodo:arrow-down-left",
	});
}

export default Component;
