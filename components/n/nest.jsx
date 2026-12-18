import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pinwfrgwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pinwfrgwy"/><line x1="4.4" x2="19.6" y1="16.25" y2="16.25"/></g>`,
		"fallback": "nodo:nest",
	});
}

export default Component;
