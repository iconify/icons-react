import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/x0ne55bhk.css';
import '../../css/n/nvx7pzbbt.css';
import '../../css/a/asn6bj62l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="x0ne55bhk"/><path class="nvx7pzbbt"/><path class="asn6bj62l"/></g>`,
		"fallback": "fmicon:export",
	});
}

export default Component;
