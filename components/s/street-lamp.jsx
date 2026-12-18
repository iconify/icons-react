import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1u36fboo.css';
import '../../css/a/a4b9fxbjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t1u36fboo"/><line x1="14.5" x2="14.5" y1="3.5" y2="5"/><path class="a4b9fxbjr"/><line x1="5" x2="10" y1="21" y2="21"/></g>`,
		"fallback": "nodo:street-lamp",
	});
}

export default Component;
