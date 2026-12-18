import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ns5ieyp6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ns5ieyp6v"/><line x1="5.75" x2="18.25" y1="10.25" y2="10.25"/></g>`,
		"fallback": "nodo:vase",
	});
}

export default Component;
