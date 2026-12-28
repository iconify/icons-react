import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n_37o2z3g.css';
import '../../css/n/nv65zsn4h.css';
import '../../css/a/a-30z9bkj.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="n_37o2z3g"/><path class="nv65zsn4h"/><path class="a-30z9bkj"/></g>`,
		"fallback": "flag:td-4x3",
	});
}

export default Component;
