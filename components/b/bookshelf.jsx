import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zapwkmbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zapwkmbew"/><line x1="3.5" x2="20.5" y1="12" y2="12"/><line x1="7" x2="7" y1="6.25" y2="12"/><line x1="10" x2="10" y1="6.25" y2="12"/><line x1="12.75" x2="15.75" y1="12" y2="6.75"/><line x1="7" x2="7" y1="15.25" y2="21"/><line x1="10" x2="10" y1="15.25" y2="21"/><line x1="13" x2="13" y1="15.25" y2="21"/></g>`,
		"fallback": "nodo:bookshelf",
	});
}

export default Component;
