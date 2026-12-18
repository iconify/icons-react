import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6xigzfpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j6xigzfpk"/><line x1="5" x2="12" y1="21.25" y2="21.25"/></g>`,
		"fallback": "nodo:cloud-moon-wind",
	});
}

export default Component;
