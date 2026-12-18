import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yu4w4sncs.css';
import '../../css/d/d0oqj6bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yu4w4sncs"/><line x1="3" x2="15" y1="9" y2="9"/><line x1="3" x2="15" y1="15" y2="15"/><path class="d0oqj6bvs"/></g>`,
		"fallback": "nodo:floor-level",
	});
}

export default Component;
