import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/reo3nqp2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="3.5" y2="3.5"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><rect class="reo3nqp2s"/></g>`,
		"fallback": "nodo:distribute-vertical",
	});
}

export default Component;
