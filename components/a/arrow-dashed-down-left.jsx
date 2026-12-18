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
		"content": `<g class="hntgybcog"><line x1="18.25" x2="17.5" y1="5.75" y2="6.5"/><line x1="14.75" x2="13.75" y1="9.25" y2="10.25"/><line x1="10.75" x2="6" y1="13.25" y2="18"/><path class="d6pmkhbnf"/></g>`,
		"fallback": "nodo:arrow-dashed-down-left",
	});
}

export default Component;
