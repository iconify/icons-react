import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnmxracry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tnmxracry"/><line x1="8" x2="16" y1="8" y2="8"/><line x1="12" x2="12" y1="8" y2="16"/></g>`,
		"fallback": "nodo:text-fit",
	});
}

export default Component;
