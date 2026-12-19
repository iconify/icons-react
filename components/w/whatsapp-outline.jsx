import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n4qmvo5vl.css';
import '../../css/j/jqetcpbcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n4qmvo5vl"/><path class="jqetcpbcl"/></g>`,
		"fallback": "fmicon:whatsapp-outline",
	});
}

export default Component;
