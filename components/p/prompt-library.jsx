import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xry2zib0k.css';
import '../../css/d/dhn77w04o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xry2zib0k"/><path class="dhn77w04o"/><line x1="10.5" x2="13.5" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:prompt-library",
	});
}

export default Component;
