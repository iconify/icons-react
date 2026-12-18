import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z159ibb0o.css';
import '../../css/t/t2sse-31s.css';
import '../../css/f/fc4l9lbex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z159ibb0o"/><path class="t2sse-31s"/><path class="fc4l9lbex"/></g>`,
		"fallback": "kubai-line:gem",
	});
}

export default Component;
