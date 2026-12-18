import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ygej9y0gk.css';
import '../../css/z/zj-699bjo.css';
import '../../css/e/edzhq3bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ygej9y0gk"/><path class="zj-699bjo"/><line x1="9.5" x2="14.5" y1="7" y2="7"/><circle class="edzhq3bsz"/></g>`,
		"fallback": "nodo:receipt-printer",
	});
}

export default Component;
