import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zy06embgn.css';
import '../../css/d/doxyqcb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zy06embgn"/><line x1="7.5" x2="7.5" y1="3" y2="21"/><path class="doxyqcb8h"/></g>`,
		"fallback": "nodo:notebook-tabs",
	});
}

export default Component;
