import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fel5f_paq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fel5f_paq"/><line x1="12" x2="12" y1="5" y2="10.5"/></g>`,
		"fallback": "nodo:wetsuit",
	});
}

export default Component;
