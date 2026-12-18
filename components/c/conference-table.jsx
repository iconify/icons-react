import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ozar_wb6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ozar_wb6z"/><line x1="3.5" x2="3.5" y1="8.25" y2="10.75"/><line x1="3.5" x2="3.5" y1="13.25" y2="15.75"/><line x1="20.5" x2="20.5" y1="8.25" y2="10.75"/><line x1="20.5" x2="20.5" y1="13.25" y2="15.75"/><line x1="10.75" x2="13.25" y1="3" y2="3"/><line x1="10.75" x2="13.25" y1="21" y2="21"/></g>`,
		"fallback": "nodo:conference-table",
	});
}

export default Component;
