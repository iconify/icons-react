import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nv8uk9uti.css';
import '../../css/x/xc1zn0pnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nv8uk9uti"/><path class="xc1zn0pnu"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:egg-off",
	});
}

export default Component;
