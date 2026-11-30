import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zhcmr84ei.css';
import '../../css/d/d98-scc6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zhcmr84ei"/><path class="d98-scc6b"/></g>`,
		"fallback": "kubai-line:tv",
	});
}

export default Component;
