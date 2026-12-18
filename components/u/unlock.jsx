import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vb0owj15o.css';
import '../../css/k/ktg3d954p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vb0owj15o"/><path class="ktg3d954p"/><line x1="12" x2="12" y1="14.75" y2="16.75"/></g>`,
		"fallback": "nodo:unlock",
	});
}

export default Component;
