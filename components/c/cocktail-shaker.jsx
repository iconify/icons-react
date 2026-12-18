import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hx9s86n4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hx9s86n4v"/><line x1="10.5" x2="13.5" y1="5" y2="5"/><line x1="7.25" x2="16.75" y1="10.25" y2="10.25"/></g>`,
		"fallback": "nodo:cocktail-shaker",
	});
}

export default Component;
