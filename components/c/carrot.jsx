import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bynrauo9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bynrauo9w"/><line x1="7.28" x2="8.7" y1="14.92" y2="16.33"/><line x1="12.05" x2="10.64" y1="14.76" y2="13.35"/></g>`,
		"fallback": "nodo:carrot",
	});
}

export default Component;
