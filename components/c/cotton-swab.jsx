import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3dmn-jow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y3dmn-jow"/><line x1="8.25" x2="15.75" y1="15.75" y2="8.25"/></g>`,
		"fallback": "nodo:cotton-swab",
	});
}

export default Component;
