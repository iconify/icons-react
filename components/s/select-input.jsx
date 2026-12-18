import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kjf0vtblz.css';
import '../../css/g/gfhxmltth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kjf0vtblz"/><line x1="6" x2="10" y1="9" y2="9"/><path class="gfhxmltth"/><line x1="4.5" x2="15" y1="17.25" y2="17.25"/><line x1="4.5" x2="11" y1="20.75" y2="20.75"/></g>`,
		"fallback": "nodo:select-input",
	});
}

export default Component;
