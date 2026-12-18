import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q8_aj-28n.css';
import '../../css/m/m39sc3exa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="q8_aj-28n"/><line x1="4.5" x2="9.5" y1="13" y2="13"/><rect class="m39sc3exa"/><line x1="13" x2="19.5" y1="9.67" y2="9.67"/><line x1="13" x2="19.5" y1="14.33" y2="14.33"/></g>`,
		"fallback": "nodo:litmus-paper",
	});
}

export default Component;
