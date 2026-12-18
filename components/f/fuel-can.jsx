import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fa4-eublk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fa4-eublk"/><line x1="9" x2="15" y1="11" y2="16.5"/><line x1="15" x2="9" y1="11" y2="16.5"/></g>`,
		"fallback": "nodo:fuel-can",
	});
}

export default Component;
