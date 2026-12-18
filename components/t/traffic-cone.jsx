import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4t4cwb9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y4t4cwb9q"/><line x1="3.5" x2="20.5" y1="20" y2="20"/><line x1="9.37" x2="14.63" y1="9.5" y2="9.5"/><line x1="8.03" x2="15.97" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:traffic-cone",
	});
}

export default Component;
