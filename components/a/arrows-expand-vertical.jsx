import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3nplmz9h.css';
import '../../css/y/y_o-wpb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="12" y2="12"/><line x1="12" x2="12" y1="8.5" y2="3"/><path class="d3nplmz9h"/><line x1="12" x2="12" y1="15.5" y2="21"/><path class="y_o-wpb0w"/></g>`,
		"fallback": "nodo:arrows-expand-vertical",
	});
}

export default Component;
