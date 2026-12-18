import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-djn6b_o.css';
import '../../css/m/m7l9-cchj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u-djn6b_o"/><path class="m7l9-cchj"/><line x1="12" x2="12" y1="13" y2="21"/></g>`,
		"fallback": "nodo:bug",
	});
}

export default Component;
