import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/szvj6fbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="szvj6fbrq"/><line x1="17.5" x2="21.25" y1="15" y2="10.25"/><line x1="9" x2="15.5" y1="13" y2="13"/></g>`,
		"fallback": "nodo:origami",
	});
}

export default Component;
