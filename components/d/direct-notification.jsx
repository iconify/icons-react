import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvfuc-jrm.css';
import '../../css/m/mvx2gt37q.css';
import '../../css/d/dd4jqlbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fvfuc-jrm"/><path class="mvx2gt37q"/><path class="dd4jqlbvr"/></g>`,
		"fallback": "fmicon:direct-notification",
	});
}

export default Component;
