import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-0wg4b7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c-0wg4b7a"/><line x1="3" x2="5.5" y1="12" y2="12"/><line x1="10.75" x2="13.25" y1="12" y2="12"/><line x1="18.5" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:page-break",
	});
}

export default Component;
