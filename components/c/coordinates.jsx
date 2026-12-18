import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2053lqba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u2053lqba"/><line x1="6.25" x2="8" y1="10.75" y2="10.75"/><line x1="10.25" x2="12" y1="10.75" y2="10.75"/><line x1="15" x2="15" y1="13.75" y2="15.25"/><line x1="15" x2="15" y1="17.5" y2="18"/></g>`,
		"fallback": "nodo:coordinates",
	});
}

export default Component;
