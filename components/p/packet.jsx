import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ux0_n7b0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ux0_n7b0w"/><line x1="12" x2="12" y1="6" y2="18"/><line x1="15" x2="18" y1="10.25" y2="10.25"/><line x1="15" x2="16.5" y1="13.75" y2="13.75"/><line x1="2.75" x2="5" y1="9.5" y2="9.5"/><line x1="3.75" x2="5" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:packet",
	});
}

export default Component;
