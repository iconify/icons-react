import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iv0fmacwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iv0fmacwe"/><line x1="2.75" x2="8.6" y1="13.75" y2="10.6"/><line x1="8.6" x2="15.75" y1="10.6" y2="11.25"/><line x1="15.75" x2="21.25" y1="11.25" y2="10"/><line x1="15.75" x2="21.25" y1="11.25" y2="13"/><line x1="15.75" x2="21.25" y1="11.25" y2="16"/></g>`,
		"fallback": "nodo:prism",
	});
}

export default Component;
