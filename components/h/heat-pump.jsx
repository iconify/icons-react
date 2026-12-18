import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ekgl6qb8f.css';
import '../../css/v/vpeqygblq.css';
import '../../css/e/e_9cfvk2r.css';
import '../../css/f/fmyh7nblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ekgl6qb8f"/><circle class="vpeqygblq"/><circle class="e_9cfvk2r"/><line x1="16" x2="18.5" y1="8.25" y2="8.25"/><line x1="16" x2="18.5" y1="11.25" y2="11.25"/><line x1="16" x2="18.5" y1="14.25" y2="14.25"/><path class="fmyh7nblz"/></g>`,
		"fallback": "nodo:heat-pump",
	});
}

export default Component;
