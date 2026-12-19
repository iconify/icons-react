import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cni0oebwx.css';
import '../../css/v/vf0v_jbsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cni0oebwx"/><path class="vf0v_jbsy"/></g>`,
		"fallback": "fmicon:huobi-token-ht-outline",
	});
}

export default Component;
