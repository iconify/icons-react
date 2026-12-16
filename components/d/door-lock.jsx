import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/r6fmagbnk.css';
import '../../css/x/xtp1jp3dy.css';
import '../../css/j/jayq51bhb.css';
import '../../css/g/gqtcpbddk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="r6fmagbnk wm-k"/><path class="wm-s xtp1jp3dy"/><path class="jayq51bhb"/><path class="gqtcpbddk"/></g>`,
		"fallback": "withicons-bauhaus:door-lock",
	});
}

export default Component;
