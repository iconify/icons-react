import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dnblhqb8l.css';
import '../../css/b/b22rfdbej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dnblhqb8l"/><line x1="3.5" x2="20.5" y1="16.25" y2="16.25"/><circle class="b22rfdbej"/></g>`,
		"fallback": "nodo:cake-slice",
	});
}

export default Component;
