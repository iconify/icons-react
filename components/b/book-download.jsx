import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zj7nqybvr.css';
import '../../css/d/d9yv71b2e.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zj7nqybvr"/><path class="d9yv71b2e"/><line x1="9" x2="15" y1="7.5" y2="7.5"/><path class="w169wwp-q"/></g>`,
		"fallback": "nodo:book-download",
	});
}

export default Component;
