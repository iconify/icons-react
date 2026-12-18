import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvz9c8brq.css';
import '../../css/d/dwwu2gbvz.css';
import '../../css/u/u6h9loi4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="yvz9c8brq"/><path class="dwwu2gbvz"/><path class="u6h9loi4k"/><line x1="12" x2="12" y1="15.5" y2="21"/></g>`,
		"fallback": "nodo:podcast",
	});
}

export default Component;
