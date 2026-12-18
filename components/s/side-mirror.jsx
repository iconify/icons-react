import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-22n9bco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u-22n9bco"/><line x1="12.75" x2="15.25" y1="11" y2="8.5"/><line x1="14.75" x2="17.75" y1="12.5" y2="9.5"/><line x1="3.75" x2="3.75" y1="5" y2="20"/><line x1="3.75" x2="9.5" y1="12.75" y2="12.75"/></g>`,
		"fallback": "nodo:side-mirror",
	});
}

export default Component;
