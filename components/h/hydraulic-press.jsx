import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ixcgxac6q.css';
import '../../css/z/z823mhqjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ixcgxac6q"/><line x1="12" x2="12" y1="10" y2="12.5"/><path class="z823mhqjy"/></g>`,
		"fallback": "nodo:hydraulic-press",
	});
}

export default Component;
