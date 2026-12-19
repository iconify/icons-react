import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wfpztobqe.css';
import '../../css/x/xnwefrbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wfpztobqe"/><path class="xnwefrbjl"/></g>`,
		"fallback": "fmicon:decred-dcr-outline",
	});
}

export default Component;
