import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o4j2t92bd.css';
import '../../css/q/qsz7jbc9l.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/i/imko651pz.css';
import '../../css/m/ml-xu4zns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="o4j2t92bd"/><path class="qsz7jbc9l"/><path class="h7wqe9wcf"/><path class="imko651pz"/><path class="ml-xu4zns"/></g>`,
		"fallback": "fmicon:money-forbidden",
	});
}

export default Component;
