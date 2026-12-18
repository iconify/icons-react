import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dzgjb7b6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dzgjb7b6d"/><line x1="10.5" x2="13.5" y1="3.5" y2="3.5"/><line x1="20.5" x2="20.5" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="20.5" y2="20.5"/><line x1="3.5" x2="3.5" y1="10.5" y2="13.5"/></g>`,
		"fallback": "nodo:square-dashed",
	});
}

export default Component;
