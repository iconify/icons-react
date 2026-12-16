import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/yx4bvub9q.css';
import '../../css/f/fptevubsi.css';
import '../../css/y/y3a_j_bej.css';
import '../../css/j/j-3-pjmho.css';
import '../../css/u/uugecb2kd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco yx4bvub9q"/><path class="fptevubsi wm-deco"/><path class="wm-k y3a_j_bej"/><path class="j-3-pjmho wm-k"/><path class="uugecb2kd wm-a"/></g>`,
		"fallback": "withicons:hockey-blueprint",
	});
}

export default Component;
