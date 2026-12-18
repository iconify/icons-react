import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m3fo2tbxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m3fo2tbxq"/><line x1="7.5" x2="7.5" y1="10" y2="5"/><line x1="10.5" x2="10.5" y1="10" y2="3"/><line x1="13.5" x2="13.5" y1="10" y2="4"/><line x1="16.5" x2="16.5" y1="10" y2="5.5"/></g>`,
		"fallback": "nodo:fries",
	});
}

export default Component;
