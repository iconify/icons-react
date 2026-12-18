import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j58_jzs4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j58_jzs4h"/><line x1="3.5" x2="13" y1="21" y2="21"/></g>`,
		"fallback": "nodo:highlighter",
	});
}

export default Component;
