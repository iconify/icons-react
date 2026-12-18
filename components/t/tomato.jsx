import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fug8rmprs.css';
import '../../css/c/cp7h2cdhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fug8rmprs"/><path class="cp7h2cdhg"/><line x1="12" x2="12.75" y1="5.08" y2="2.75"/></g>`,
		"fallback": "nodo:tomato",
	});
}

export default Component;
