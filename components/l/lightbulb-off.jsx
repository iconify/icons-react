import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fa2rmq-ul.css';
import '../../css/n/nbblpcwbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fa2rmq-ul"/><line x1="9.5" x2="14.5" y1="18.5" y2="18.5"/><line x1="10.5" x2="13.5" y1="21" y2="21"/><path class="nbblpcwbs"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:lightbulb-off",
	});
}

export default Component;
