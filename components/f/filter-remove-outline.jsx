import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v-jwun7qb.css';
import '../../css/r/rghgx3b9g.css';
import '../../css/f/f2ms26bck.css';
import '../../css/q/qacvd4yec.css';
import '../../css/u/ufmk769lt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v-jwun7qb"/><path class="rghgx3b9g"/><path class="f2ms26bck"/><path class="qacvd4yec"/><path class="ufmk769lt"/></g>`,
		"fallback": "fmicon:filter-remove-outline",
	});
}

export default Component;
