import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yvf-u_3gi.css';
import '../../css/h/hf9qw3bvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yvf-u_3gi"/><path class="hf9qw3bvj"/></g>`,
		"fallback": "fmicon:messages-3-twotone",
	});
}

export default Component;
