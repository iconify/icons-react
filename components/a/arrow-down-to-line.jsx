import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gmbq87bcx.css';
import '../../css/f/f21ov6_9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gmbq87bcx"/><path class="f21ov6_9b"/></g>`,
		"fallback": "kubai-line:arrow-down-to-line",
	});
}

export default Component;
