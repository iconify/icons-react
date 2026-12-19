import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/c0uaquxim.css';
import '../../css/t/tvyw67aij.css';
import '../../css/w/wfnff9_mx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="c0uaquxim"/><path class="tvyw67aij"/><path class="wfnff9_mx"/></g>`,
		"fallback": "fmicon:login",
	});
}

export default Component;
