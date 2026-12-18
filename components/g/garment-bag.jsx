import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfusrbcdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bfusrbcdy"/><line x1="12" x2="12" y1="10.5" y2="18.5"/></g>`,
		"fallback": "nodo:garment-bag",
	});
}

export default Component;
