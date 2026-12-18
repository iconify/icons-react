import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jcnshfbyx.css';
import '../../css/b/b7w467xyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jcnshfbyx"/><path class="b7w467xyz"/></g>`,
		"fallback": "kubai-line:message-square-share",
	});
}

export default Component;
