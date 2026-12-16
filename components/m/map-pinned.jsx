import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qcof79b9h.css';
import '../../css/w/wt2v25byr.css';
import '../../css/p/pp-chuf1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qcof79b9h"/><path class="wt2v25byr"/><path class="pp-chuf1n"/></g>`,
		"fallback": "withicons-bauhaus:map-pinned",
	});
}

export default Component;
