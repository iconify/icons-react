import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="6.25" x2="8.25" y1="6.5" y2="6.5"/><line x1="9" x2="9" y1="9" y2="17"/><line x1="15" x2="15" y1="9" y2="17"/><line x1="9" x2="15" y1="13" y2="13"/></g>`,
		"fallback": "nodo:chemical-element",
	});
}

export default Component;
