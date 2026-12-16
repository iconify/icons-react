import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/ecl9mibod.css';
import '../../css/n/nbzr46bna.css';
import '../../css/i/ixh4nrxwz.css';
import '../../css/y/y-275v1vl.css';
import '../../css/h/hu33ufrcx.css';
import '../../css/j/jl7515bhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ecl9mibod wm-shadow"/><path class="nbzr46bna"/><path class="ixh4nrxwz"/><path class="y-275v1vl"/><path class="hu33ufrcx"/><path class="jl7515bhq"/></g>`,
		"fallback": "withicons-retro:shield-ellipsis",
	});
}

export default Component;
