import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/ciskmib3d.css';
import '../../css/f/fci91qb1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ciskmib3d"/><path class="fci91qb1t"/></g>`,
		"fallback": "fmicon:slash-twotone",
	});
}

export default Component;
