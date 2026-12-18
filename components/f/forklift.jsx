import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l1vj29b1o.css';
import '../../css/y/yhge0m0dz.css';
import '../../css/a/aclp77bja.css';
import '../../css/l/lr18tq8xf.css';
import '../../css/d/d82ifac7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l1vj29b1o"/><path class="yhge0m0dz"/><path class="aclp77bja"/><path class="lr18tq8xf"/><path class="d82ifac7v"/></g>`,
		"fallback": "kubai-line:forklift",
	});
}

export default Component;
