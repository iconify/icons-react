import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_gj9z42a.css';
import '../../css/y/ysk_6qbaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_gj9z42a"/><line x1="12" x2="12" y1="8.5" y2="2.75"/><path class="ysk_6qbaz"/></g>`,
		"fallback": "nodo:sandcastle",
	});
}

export default Component;
