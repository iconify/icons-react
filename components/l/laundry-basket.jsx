import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjagah6me.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fjagah6me"/><line x1="10" x2="14" y1="13.25" y2="13.25"/><line x1="8.5" x2="8.5" y1="16.5" y2="18"/><line x1="12" x2="12" y1="16.5" y2="18"/><line x1="15.5" x2="15.5" y1="16.5" y2="18"/></g>`,
		"fallback": "nodo:laundry-basket",
	});
}

export default Component;
