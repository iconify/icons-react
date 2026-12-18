import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2jmhyb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y2jmhyb0q"/><line x1="9" x2="15" y1="11.5" y2="9"/><line x1="9" x2="15" y1="15" y2="12.5"/></g>`,
		"fallback": "nodo:screw",
	});
}

export default Component;
