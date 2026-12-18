import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n3x2bqb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n3x2bqb8c"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:grass",
	});
}

export default Component;
