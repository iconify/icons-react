import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p0_cwgujl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="p0_cwgujl"/><line x1="7" x2="17" y1="3.5" y2="3.5"/><line x1="7" x2="17" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:carousel-vertical",
	});
}

export default Component;
