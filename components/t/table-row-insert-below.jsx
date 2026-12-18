import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z4_b3cblf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="z4_b3cblf"/><line x1="3.5" x2="20.5" y1="8.25" y2="8.25"/><line x1="9.25" x2="9.25" y1="3" y2="13.5"/><line x1="14.75" x2="14.75" y1="3" y2="13.5"/><line x1="12" x2="12" y1="16" y2="21"/><line x1="9.5" x2="14.5" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:table-row-insert-below",
	});
}

export default Component;
