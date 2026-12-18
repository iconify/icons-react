import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a7wn-pyfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a7wn-pyfu"/><line x1="4" x2="14.75" y1="20.25" y2="20.25"/><line x1="4" x2="4" y1="19" y2="21.5"/><line x1="14.75" x2="14.75" y1="19" y2="21.5"/></g>`,
		"fallback": "nodo:floor-area",
	});
}

export default Component;
