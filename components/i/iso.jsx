import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u37qdgq4u.css';
import '../../css/g/g5ifjzg0h.css';
import '../../css/y/yk0h6ib3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u37qdgq4u"/><line x1="6" x2="6" y1="9" y2="15"/><path class="g5ifjzg0h"/><rect class="yk0h6ib3o"/></g>`,
		"fallback": "nodo:iso",
	});
}

export default Component;
